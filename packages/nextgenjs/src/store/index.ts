import { trackProperty, triggerProperty } from "../reactivity/index.js";

type AnyRecord = Record<PropertyKey, unknown>;

function isObject(value: unknown): value is AnyRecord {
  return typeof value === "object" && value !== null;
}

const proxyCache = new WeakMap<object, any>();
const rawCache = new WeakMap<object, any>();

export function state<T extends object>(source: T): T {
  // If it's already a proxy, return it
  if ((source as any).__isProxy) {
    return source as T;
  }

  // Check cache
  const cachedProxy = proxyCache.get(source);
  if (cachedProxy) {
    return cachedProxy as T;
  }

  const proxy = new Proxy(source, {
    get(target, key, receiver) {
      if (key === "__isProxy") return true;
      if (key === "__raw") return target;
      
      trackProperty(target, key);
      
      const value = Reflect.get(target, key, receiver);
      
      // Don't proxy functions or non-objects
      if (typeof value === "function" || !isObject(value)) {
        return value;
      }

      return state(value);
    },
    set(target, key, value, receiver) {
      const previous = Reflect.get(target, key, target);
      
      // Extract raw value if setting a proxy
      const rawValue = (value && (value as any).__isProxy) ? (value as any).__raw : value;
      
      const result = Reflect.set(target, key, rawValue, target);
      
      if (!Object.is(previous, rawValue)) {
        triggerProperty(target, key);
        
        // DevTools Hook
        if ((window as any).__NEXTGEN_DEVTOOLS__) {
          (window as any).__NEXTGEN_DEVTOOLS__.emit("state:update", { 
            target, 
            key, 
            value: rawValue, 
            previous 
          });
        }

        // If it's a new property, trigger keys update
        if (previous === undefined) {
          triggerProperty(target, "_keys");
        }
        
        // Special handling for arrays: if we change an index or length, 
        // we might want to trigger a general change notification
        if (Array.isArray(target)) {
          triggerProperty(target, "length");
        }
      }
      return result;
    },
    defineProperty(target, key, attributes) {
      const result = Reflect.defineProperty(target, key, attributes);
      if (result) {
        triggerProperty(target, key);
        if (Array.isArray(target)) {
          triggerProperty(target, "length");
        }
      }
      return result;
    },
    deleteProperty(target, key) {
      const hadKey = Reflect.has(target, key);
      const result = Reflect.deleteProperty(target, key);
      if (hadKey && result) {
        triggerProperty(target, key);
        triggerProperty(target, "_keys");
        if (Array.isArray(target)) {
          triggerProperty(target, "length");
        }
      }
      return result;
    },
    ownKeys(target) {
      trackProperty(target, "_keys"); // Track keys for iteration
      return Reflect.ownKeys(target);
    }
  });

  proxyCache.set(source, proxy);
  rawCache.set(proxy, source);
  return proxy;
}
