import { setAutoCleanupRegistrar } from "../../reactivity/src/index.js";
let currentOwner = null;
setAutoCleanupRegistrar((dispose) => {
    if (currentOwner) {
        currentOwner.cleanupCallbacks.push(dispose);
    }
});
export function createOwner() {
    return {
        initCallbacks: [],
        cleanupCallbacks: [],
        mounted: false
    };
}
export function withOwner(owner, fn) {
    const previous = currentOwner;
    currentOwner = owner;
    try {
        return fn();
    }
    finally {
        currentOwner = previous;
    }
}
export function getCurrentOwner() {
    return currentOwner;
}
export function init(fn) {
    if (!currentOwner) {
        throw new Error("init() must run during component setup.");
    }
    currentOwner.initCallbacks.push(fn);
}
export function cleanup(fn) {
    if (!currentOwner) {
        throw new Error("cleanup() must run during component setup.");
    }
    currentOwner.cleanupCallbacks.push(fn);
}
export function mountOwner(owner) {
    if (owner.mounted) {
        return;
    }
    owner.mounted = true;
    for (const callback of owner.initCallbacks) {
        callback();
    }
}
export function disposeOwner(owner) {
    for (const callback of owner.cleanupCallbacks.splice(0)) {
        callback();
    }
    owner.initCallbacks.length = 0;
    owner.mounted = false;
}
//# sourceMappingURL=owner.js.map