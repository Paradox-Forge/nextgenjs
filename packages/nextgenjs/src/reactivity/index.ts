export type Cleanup = () => void;
export type Accessor<T> = {
  (): T;
  (value: T | ((current: T) => T)): T;
};
export type Reader<T> = () => T;

type Subscriber = ReactiveComputation;

interface Dependency {
  subscribers: Set<Subscriber>;
}

let activeComputation: ReactiveComputation | null = null;
let autoCleanupRegistrar: ((cleanup: Cleanup) => void) | null = null;

class ReactiveComputation {
  private readonly fn: () => void;
  private readonly ownerCleanup: Cleanup[];
  private deps = new Set<Dependency>();
  private queued = false;
  private disposed = false;

  constructor(fn: () => void, ownerCleanup: Cleanup[] = []) {
    this.fn = fn;
    this.ownerCleanup = ownerCleanup;
    if (ownerCleanup.length > 0) {
      ownerCleanup.push(() => this.dispose());
    }
  }

  run(): void {
    if (this.disposed) {
      return;
    }

    this.cleanupDependencies();
    const previous = activeComputation;
    activeComputation = this;

    try {
      this.fn();
    } catch (error) {
      console.error("NextGenJS: Error in reactive computation:", error);
    } finally {
      activeComputation = previous;
      this.queued = false;
    }
  }

  track(dep: Dependency): void {
    if (!this.deps.has(dep)) {
      this.deps.add(dep);
      dep.subscribers.add(this);
    }
  }

  notify(): void {
    if (this.queued || this.disposed) {
      return;
    }

    this.queued = true;
    queueMicrotask(() => this.run());
  }

  dispose(): void {
    if (this.disposed) {
      return;
    }

    this.disposed = true;
    this.cleanupDependencies();
  }

  private cleanupDependencies(): void {
    for (const dep of this.deps) {
      dep.subscribers.delete(this);
    }

    this.deps.clear();
  }
}

// DevTools Hooks
const __NEXTGEN_DEVTOOLS__ = typeof window !== "undefined" ? ((window as any).__NEXTGEN_DEVTOOLS__ = (window as any).__NEXTGEN_DEVTOOLS__ || {
  signals: new Map(),
  computations: new Set(),
  emit: (event: string, data: any) => {
    window.dispatchEvent(new CustomEvent(`nextgen:${event}`, { detail: data }));
  }
}) : null;

class ReactiveValue<T> implements Dependency {
  subscribers = new Set<Subscriber>();
  private id = Math.random().toString(36).substr(2, 9);

  constructor(private value: T) {
    if (__NEXTGEN_DEVTOOLS__) {
      __NEXTGEN_DEVTOOLS__.signals.set(this.id, { value });
      __NEXTGEN_DEVTOOLS__.emit("signal:create", { id: this.id, value });
    }
  }

  get(): T {
    if (activeComputation) {
      activeComputation.track(this);
    }

    return this.value;
  }

  set(next: T | ((current: T) => T)): T {
    const resolved =
      (typeof next === "function" && !(next as any).__isSignal) ? (next as (current: T) => T)(this.value) : next;

    if (Object.is(resolved, this.value)) {
      return this.value;
    }

    this.value = resolved as T;
    
    if (__NEXTGEN_DEVTOOLS__) {
      __NEXTGEN_DEVTOOLS__.signals.set(this.id, { value: this.value });
      __NEXTGEN_DEVTOOLS__.emit("signal:update", { id: this.id, value: this.value });
    }

    this.flush();
    return this.value;
  }

  flush(): void {
    // Notify all subscribers
    const subs = [...this.subscribers];
    if (subs.length > 0) {
      // We don't clear subscribers here because they are cleared 
      // when the computation runs (this.cleanupDependencies())
      for (const subscriber of subs) {
        subscriber.notify();
      }
    }
  }
}

export function untrack<T>(fn: () => T): T {
  const previous = activeComputation;
  activeComputation = null;

  try {
    return fn();
  } finally {
    activeComputation = previous;
  }
}

export function createCell<T>(value: T): ReactiveValue<T> {
  return new ReactiveValue(value);
}

export function $<T>(initial: T): Accessor<T> {
  const cell = createCell(initial);

  const accessor = (function accessor(value?: T | ((current: T) => T)) {
    if (arguments.length === 0) {
      return cell.get();
    }

    return cell.set(value as T | ((current: T) => T));
  }) as Accessor<T>;

  (accessor as any).__isSignal = true;
  return accessor;
}

export function watch(fn: () => void, cleanupBucket: Cleanup[] = []): Cleanup {
  const computation = new ReactiveComputation(fn, cleanupBucket);
  computation.run();
  const stop = () => computation.dispose();
  if (cleanupBucket.length === 0 && autoCleanupRegistrar) {
    autoCleanupRegistrar(stop);
  }
  return stop;
}

export function derive<T>(fn: () => T): Reader<T> {
  const value = createCell<T>(undefined as T);
  let ready = false;

  watch(() => {
    const next = fn();
    ready = true;
    value.set(next);
  });

  const accessor = (() => {
    if (!ready) {
      value.set(fn());
      ready = true;
    }

    return value.get();
  }) as Reader<T>;

  return accessor;
}

const targetMap = new WeakMap<object, Map<PropertyKey, ReactiveValue<unknown>>>();

function getPropertyCell(target: object, key: PropertyKey): ReactiveValue<unknown> {
  let propertyMap = targetMap.get(target);
  if (!propertyMap) {
    propertyMap = new Map();
    targetMap.set(target, propertyMap);
  }

  let cell = propertyMap.get(key) as ReactiveValue<unknown> | undefined;
  if (!cell) {
    cell = createCell<unknown>(undefined);
    propertyMap.set(key, cell);
  }

  return cell;
}

export function trackProperty(target: object, key: PropertyKey): void {
  // console.log("NextGenJS: Tracking property:", key);
  getPropertyCell(target, key).get();
}

export function triggerProperty(target: object, key: PropertyKey): void {
  getPropertyCell(target, key).flush();
}

export function setAutoCleanupRegistrar(
  registrar: ((cleanup: Cleanup) => void) | null
): void {
  autoCleanupRegistrar = registrar;
}
