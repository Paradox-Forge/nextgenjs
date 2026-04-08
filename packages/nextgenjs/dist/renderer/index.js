import { watch } from "../reactivity/index.js";
import { createOwner, disposeOwner, getCurrentOwner, mountOwner, withOwner } from "../runtime/owner.js";
import { Fragment } from "../runtime/vnode.js";
function isVNode(value) {
    return typeof value === "object" && value !== null && "type" in value && "props" in value;
}
function isPrimitive(value) {
    return typeof value === "string" || typeof value === "number";
}
function normalizeValue(value) {
    if (Array.isArray(value)) {
        return value.flatMap((entry) => normalizeValue(entry));
    }
    return [value];
}
function insertNodes(parent, nodes, anchor) {
    for (const node of nodes) {
        parent.insertBefore(node, anchor);
    }
}
function detachNodes(nodes) {
    for (const node of nodes) {
        node.parentNode?.removeChild(node);
    }
}
function setAttribute(el, key, value) {
    if (value == null || value === false) {
        el.removeAttribute(key);
        return;
    }
    if (key === "class") {
        el.className = String(value);
        return;
    }
    if (key === "style" && typeof value === "object") {
        Object.assign(el.style, value);
        return;
    }
    if (key in el && key !== "list" && key !== "form") {
        el[key] = value;
        return;
    }
    if (value === true) {
        el.setAttribute(key, "");
        return;
    }
    el.setAttribute(key, String(value));
}
function mountDynamic(factory, parent, anchor, owner) {
    const start = document.createComment("ng-start");
    const end = document.createComment("ng-end");
    parent.insertBefore(start, anchor);
    parent.insertBefore(end, anchor);
    const activeOwner = owner ?? getCurrentOwner();
    let current = [];
    const stop = watch(() => {
        try {
            for (const result of current) {
                result.dispose();
                detachNodes(result.nodes);
            }
            const value = activeOwner ? withOwner(activeOwner, factory) : factory();
            const normalized = normalizeValue(value)
                .filter((entry) => entry !== false && entry !== null && entry !== undefined);
            current = normalized.map((entry) => mountChild(entry, parent, end, activeOwner));
        }
        catch (error) {
            console.error("NextGenJS: Error in dynamic mount:", error);
        }
    });
    return {
        nodes: [start, end],
        dispose: () => {
            stop();
            for (const result of current) {
                result.dispose();
            }
            detachNodes(current.flatMap((result) => result.nodes).concat([start, end]));
        }
    };
}
function mountComponent(component, props, parent, anchor, parentOwner) {
    const owner = createOwner();
    const child = withOwner(owner, () => component(props));
    const mounted = mountChild(child, parent, anchor, owner);
    mountOwner(owner);
    return {
        nodes: mounted.nodes,
        dispose: () => {
            mounted.dispose();
            disposeOwner(owner);
        }
    };
}
function mountFragment(children, parent, anchor, owner) {
    const mounted = children
        .filter((child) => child !== false && child !== null && child !== undefined)
        .map((child) => mountChild(child, parent, anchor, owner));
    return {
        nodes: mounted.flatMap((result) => result.nodes),
        dispose: () => mounted.forEach((result) => result.dispose())
    };
}
function mountElement(vnode, parent, anchor, owner) {
    if (typeof vnode.type !== "string") {
        throw new Error("mountElement requires a string tag name.");
    }
    const element = document.createElement(vnode.type);
    const props = vnode.props ?? {};
    const childResults = [];
    const cleanup = [];
    const activeOwner = owner ?? getCurrentOwner();
    for (const [key, value] of Object.entries(props)) {
        if (key === "children") {
            continue;
        }
        const lowerKey = key.toLowerCase();
        const isEvent = typeof value === "function" && (lowerKey.startsWith("on") ||
            ["click", "input", "change", "submit", "focus", "blur", "keydown", "keyup", "keypress"].includes(lowerKey));
        if (isEvent) {
            const eventName = lowerKey.startsWith("on") ? lowerKey.slice(2) : lowerKey;
            const handler = (e) => {
                try {
                    activeOwner ? withOwner(activeOwner, () => value(e)) : value(e);
                }
                catch (error) {
                    console.error("NextGenJS: Error in event handler:", error);
                }
            };
            element.addEventListener(eventName, handler);
            cleanup.push(() => element.removeEventListener(eventName, handler));
            continue;
        }
        if (typeof value === "function") {
            cleanup.push(watch(() => {
                try {
                    const attrValue = activeOwner ? withOwner(activeOwner, value) : value();
                    setAttribute(element, key, attrValue);
                }
                catch (error) {
                    console.error("NextGenJS: Error updating attribute:", key, error);
                }
            }));
            continue;
        }
        setAttribute(element, key, value);
    }
    for (const child of normalizeValue(props.children ?? [])) {
        if (child === false || child === null || child === undefined) {
            continue;
        }
        childResults.push(mountChild(child, element, null, activeOwner));
    }
    parent.insertBefore(element, anchor);
    return {
        nodes: [element],
        dispose: () => {
            cleanup.forEach((fn) => fn());
            childResults.forEach((result) => result.dispose());
            element.remove();
        }
    };
}
function mountChild(child, parent, anchor, ownerOverride) {
    try {
        if (typeof child === "function") {
            return mountDynamic(child, parent, anchor, ownerOverride);
        }
        if (isPrimitive(child)) {
            const text = document.createTextNode(String(child));
            parent.insertBefore(text, anchor);
            return {
                nodes: [text],
                dispose: () => text.remove()
            };
        }
        if (Array.isArray(child)) {
            return mountFragment(child, parent, anchor, ownerOverride);
        }
        if (!isVNode(child)) {
            const comment = document.createComment("ng-empty");
            parent.insertBefore(comment, anchor);
            return {
                nodes: [comment],
                dispose: () => comment.remove()
            };
        }
        if (child.type === Fragment) {
            return mountFragment(child.props?.children ?? [], parent, anchor, ownerOverride);
        }
        if (typeof child.type === "function") {
            return mountComponent(child.type, child.props ?? {}, parent, anchor, ownerOverride);
        }
        return mountElement(child, parent, anchor, ownerOverride);
    }
    catch (error) {
        console.error("NextGenJS: Error mounting child:", error, child);
        throw error;
    }
}
export function render(child, container) {
    if (!container) {
        console.error("NextGenJS: Container element not found!");
        return () => { };
    }
    try {
        container.textContent = "";
        const mounted = mountChild(child, container, null);
        return () => mounted.dispose();
    }
    catch (error) {
        console.error("NextGenJS: Critical error during render:", error);
        return () => { };
    }
}
function escapeHtml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}
function renderAttribute(key, value) {
    if (value == null || value === false || key.startsWith("on")) {
        return "";
    }
    if (value === true) {
        return ` ${key}`;
    }
    return ` ${key}="${escapeHtml(String(value))}"`;
}
export function renderToString(child) {
    if (child === null || child === undefined || child === false) {
        return "";
    }
    if (typeof child === "function") {
        return renderToString(child());
    }
    if (isPrimitive(child)) {
        return escapeHtml(String(child));
    }
    if (Array.isArray(child)) {
        return child.map((entry) => renderToString(entry)).join("");
    }
    if (!isVNode(child)) {
        return "";
    }
    if (child.type === Fragment) {
        return (child.props.children ?? []).map((entry) => renderToString(entry)).join("");
    }
    if (typeof child.type === "function") {
        const owner = createOwner();
        try {
            const output = withOwner(owner, () => child.type(child.props));
            return renderToString(output);
        }
        finally {
            disposeOwner(owner);
        }
    }
    const props = child.props ?? {};
    const attributes = Object.entries(props)
        .filter(([key]) => key !== "children")
        .map(([key, value]) => renderAttribute(key, typeof value === "function" && !key.startsWith("on") ? value() : value))
        .join("");
    const children = (props.children ?? []).map((entry) => renderToString(entry)).join("");
    const tagName = typeof child.type === "string" ? child.type : String(child.type);
    return `<${tagName}${attributes}>${children}</${tagName}>`;
}
function hydrateNode(child, node) {
    if (!node) {
        return null;
    }
    if (child == null || child === false) {
        return node.nextSibling;
    }
    if (typeof child === "function") {
        const textNode = node.nodeType === Node.TEXT_NODE ? node : null;
        if (!textNode) {
            return node.nextSibling;
        }
        watch(() => {
            textNode.textContent = String(child() ?? "");
        });
        return textNode.nextSibling;
    }
    if (isPrimitive(child)) {
        if (node.nodeType === Node.TEXT_NODE) {
            node.textContent = String(child);
        }
        return node.nextSibling;
    }
    if (Array.isArray(child)) {
        let current = node;
        for (const entry of child) {
            current = hydrateNode(entry, current);
        }
        return current;
    }
    if (!isVNode(child)) {
        return node.nextSibling;
    }
    if (typeof child.type === "function") {
        const owner = createOwner();
        const output = withOwner(owner, () => child.type(child.props));
        const next = hydrateNode(output, node);
        mountOwner(owner);
        return next;
    }
    const element = node;
    for (const [key, value] of Object.entries(child.props ?? {})) {
        if (key === "children") {
            continue;
        }
        if (key.startsWith("on") && typeof value === "function") {
            element.addEventListener(key.slice(2).toLowerCase(), value);
            continue;
        }
        if (typeof value === "function") {
            watch(() => setAttribute(element, key, value()));
            continue;
        }
        setAttribute(element, key, value);
    }
    let cursor = element.firstChild;
    for (const entry of child.props.children ?? []) {
        cursor = hydrateNode(entry, cursor);
    }
    return element.nextSibling;
}
export function hydrate(child, container) {
    hydrateNode(child, container.firstChild);
}
//# sourceMappingURL=index.js.map