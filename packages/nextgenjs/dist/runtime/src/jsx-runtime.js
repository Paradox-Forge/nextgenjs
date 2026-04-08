import { Fragment } from "./vnode.js";
export { Fragment };
function normalizeChildren(children) {
    const normalized = [];
    for (const child of children) {
        if (Array.isArray(child)) {
            normalized.push(...normalizeChildren(child));
        }
        else {
            normalized.push(child);
        }
    }
    return normalized;
}
function createVNode(type, props, key) {
    const nextProps = { ...(props ?? {}) };
    if ("children" in nextProps && Array.isArray(nextProps.children)) {
        nextProps.children = normalizeChildren(nextProps.children);
    }
    if (key !== undefined) {
        nextProps.key = key;
    }
    return { type, props: nextProps };
}
export function jsx(type, props, key) {
    return createVNode(type, props, key);
}
export const jsxs = jsx;
//# sourceMappingURL=jsx-runtime.js.map