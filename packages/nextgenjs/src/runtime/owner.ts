import { setAutoCleanupRegistrar, type Cleanup } from "../reactivity/index.js";

export interface Owner {
  initCallbacks: Array<() => void>;
  cleanupCallbacks: Cleanup[];
  mounted: boolean;
}

let currentOwner: Owner | null = null;

setAutoCleanupRegistrar((dispose) => {
  if (currentOwner) {
    currentOwner.cleanupCallbacks.push(dispose);
  }
});

export function createOwner(): Owner {
  return {
    initCallbacks: [],
    cleanupCallbacks: [],
    mounted: false
  };
}

export function withOwner<T>(owner: Owner, fn: () => T): T {
  const previous = currentOwner;
  currentOwner = owner;
  try {
    return fn();
  } finally {
    currentOwner = previous;
  }
}

export function getCurrentOwner(): Owner | null {
  return currentOwner;
}

export function init(fn: () => void): void {
  if (!currentOwner) {
    throw new Error("init() must run during component setup.");
  }

  currentOwner.initCallbacks.push(fn);
}

export function cleanup(fn: Cleanup): void {
  if (!currentOwner) {
    throw new Error("cleanup() must run during component setup.");
  }

  currentOwner.cleanupCallbacks.push(fn);
}

export function mountOwner(owner: Owner): void {
  if (owner.mounted) {
    return;
  }

  owner.mounted = true;
  for (const callback of owner.initCallbacks) {
    callback();
  }
}

export function disposeOwner(owner: Owner): void {
  for (const callback of owner.cleanupCallbacks.splice(0)) {
    callback();
  }
  owner.initCallbacks.length = 0;
  owner.mounted = false;
}
