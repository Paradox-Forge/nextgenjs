import { trackProperty, triggerProperty } from "../../reactivity/src/index.js";
function isObject(value) {
    return typeof value === "object" && value !== null;
}
const proxyCache = new WeakMap();
export function state(source) {
    if (proxyCache.has(source)) {
        return proxyCache.get(source);
    }
    const proxy = new Proxy(source, {
        get(target, key, receiver) {
            trackProperty(target, key);
            const value = Reflect.get(target, key, receiver);
            return isObject(value) ? state(value) : value;
        },
        set(target, key, value, receiver) {
            const previous = Reflect.get(target, key, receiver);
            const result = Reflect.set(target, key, value, receiver);
            if (!Object.is(previous, value)) {
                triggerProperty(target, key);
            }
            return result;
        },
        deleteProperty(target, key) {
            const hadKey = Reflect.has(target, key);
            const result = Reflect.deleteProperty(target, key);
            if (hadKey && result) {
                triggerProperty(target, key);
            }
            return result;
        }
    });
    proxyCache.set(source, proxy);
    return proxy;
}
//# sourceMappingURL=index.js.map