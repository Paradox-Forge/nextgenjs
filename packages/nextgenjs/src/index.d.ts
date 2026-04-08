export * from "./core/index.js";
import type { Renderable } from "./runtime/vnode.js";
declare global {
    namespace JSX {
        type Element = Renderable;
        interface IntrinsicAttributes {
            key?: string | number;
        }
        interface ElementChildrenAttribute {
            children: any;
        }
        interface IntrinsicElements {
            [elementName: string]: any;
        }
    }
}
//# sourceMappingURL=index.d.ts.map