let activeComputation = null;
let autoCleanupRegistrar = null;
class ReactiveComputation {
    fn;
    ownerCleanup;
    deps = new Set();
    queued = false;
    disposed = false;
    constructor(fn, ownerCleanup = []) {
        this.fn = fn;
        this.ownerCleanup = ownerCleanup;
        if (ownerCleanup.length > 0) {
            ownerCleanup.push(() => this.dispose());
        }
    }
    run() {
        if (this.disposed) {
            return;
        }
        this.cleanupDependencies();
        const previous = activeComputation;
        activeComputation = this;
        try {
            this.fn();
        }
        catch (error) {
            console.error("NextGenJS: Error in reactive computation:", error);
        }
        finally {
            activeComputation = previous;
            this.queued = false;
        }
    }
    track(dep) {
        if (!this.deps.has(dep)) {
            this.deps.add(dep);
            dep.subscribers.add(this);
        }
    }
    notify() {
        if (this.queued || this.disposed) {
            return;
        }
        this.queued = true;
        queueMicrotask(() => this.run());
    }
    dispose() {
        if (this.disposed) {
            return;
        }
        this.disposed = true;
        this.cleanupDependencies();
    }
    cleanupDependencies() {
        for (const dep of this.deps) {
            dep.subscribers.delete(this);
        }
        this.deps.clear();
    }
}
// DevTools Hooks
const __NEXTGEN_DEVTOOLS__ = typeof window !== "undefined" ? (window.__NEXTGEN_DEVTOOLS__ = window.__NEXTGEN_DEVTOOLS__ || {
    signals: new Map(),
    computations: new Set(),
    emit: (event, data) => {
        window.dispatchEvent(new CustomEvent(`nextgen:${event}`, { detail: data }));
    }
}) : null;
class ReactiveValue {
    value;
    subscribers = new Set();
    id = Math.random().toString(36).substr(2, 9);
    constructor(value) {
        this.value = value;
        if (__NEXTGEN_DEVTOOLS__) {
            __NEXTGEN_DEVTOOLS__.signals.set(this.id, { value });
            __NEXTGEN_DEVTOOLS__.emit("signal:create", { id: this.id, value });
        }
    }
    get() {
        if (activeComputation) {
            activeComputation.track(this);
        }
        return this.value;
    }
    set(next) {
        const resolved = (typeof next === "function" && !next.__isSignal) ? next(this.value) : next;
        if (Object.is(resolved, this.value)) {
            return this.value;
        }
        this.value = resolved;
        if (__NEXTGEN_DEVTOOLS__) {
            __NEXTGEN_DEVTOOLS__.signals.set(this.id, { value: this.value });
            __NEXTGEN_DEVTOOLS__.emit("signal:update", { id: this.id, value: this.value });
        }
        this.flush();
        return this.value;
    }
    flush() {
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
export function untrack(fn) {
    const previous = activeComputation;
    activeComputation = null;
    try {
        return fn();
    }
    finally {
        activeComputation = previous;
    }
}
export function createCell(value) {
    return new ReactiveValue(value);
}
export function $(initial) {
    const cell = createCell(initial);
    const accessor = (function accessor(value) {
        if (arguments.length === 0) {
            return cell.get();
        }
        return cell.set(value);
    });
    accessor.__isSignal = true;
    return accessor;
}
export function watch(fn, cleanupBucket = []) {
    const computation = new ReactiveComputation(fn, cleanupBucket);
    computation.run();
    const stop = () => computation.dispose();
    if (cleanupBucket.length === 0 && autoCleanupRegistrar) {
        autoCleanupRegistrar(stop);
    }
    return stop;
}
export function derive(fn) {
    const value = createCell(undefined);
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
    });
    return accessor;
}
const targetMap = new WeakMap();
function getPropertyCell(target, key) {
    let propertyMap = targetMap.get(target);
    if (!propertyMap) {
        propertyMap = new Map();
        targetMap.set(target, propertyMap);
    }
    let cell = propertyMap.get(key);
    if (!cell) {
        cell = createCell(undefined);
        propertyMap.set(key, cell);
    }
    return cell;
}
export function trackProperty(target, key) {
    // console.log("NextGenJS: Tracking property:", key);
    getPropertyCell(target, key).get();
}
export function triggerProperty(target, key) {
    getPropertyCell(target, key).flush();
}
export function setAutoCleanupRegistrar(registrar) {
    autoCleanupRegistrar = registrar;
}
//# sourceMappingURL=index.js.map