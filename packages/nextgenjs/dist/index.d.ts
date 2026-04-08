export * from "./core/index.js";
export * from "./runtime/jsx-runtime.js";
import type { Renderable } from "./runtime/vnode.js";
declare global {
    namespace JSX {
        type Element = Renderable;
        interface IntrinsicAttributes {
            key?: string | number;
        }
        interface ElementChildrenAttribute {
            children: {};
        }
        interface IntrinsicElements {
            [elementName: string]: Record<string, unknown>;
        }
    }
}
//# sourceMappingURL=index.d.ts.map