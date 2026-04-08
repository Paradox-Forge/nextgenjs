import { Fragment } from "../runtime/vnode.js";
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
function renderAttribute(key, value) {
    if (value == null || value === false)
        return "";
    if (value === true)
        return ` ${key}`;
    if (key === "class")
        return ` class="${escapeHtml(String(value))}"`;
    if (key === "style" && typeof value === "object") {
        const styleStr = Object.entries(value)
            .map(([k, v]) => `${k.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`)}:${v}`)
            .join(";");
        return ` style="${escapeHtml(styleStr)}"`;
    }
    // Skip event handlers in SSR
    if (key.startsWith("on") || ["click", "input", "change"].includes(key.toLowerCase()))
        return "";
    return ` ${key}="${escapeHtml(String(value))}"`;
}
export async function renderToString(child) {
    if (child === null || child === undefined || child === false)
        return "";
    if (typeof child === "string")
        return escapeHtml(child);
    if (typeof child === "number")
        return String(child);
    if (Array.isArray(child)) {
        const results = await Promise.all(child.map(renderToString));
        return results.join("");
    }
    if (typeof child === "function") {
        return renderToString(child());
    }
    const vnode = child;
    if (vnode.type === Fragment) {
        return renderToString(vnode.props.children || []);
    }
    if (typeof vnode.type === "function") {
        const componentResult = vnode.type(vnode.props);
        return renderToString(componentResult);
    }
    if (typeof vnode.type === "string") {
        const tag = vnode.type;
        let propsStr = "";
        for (const [key, value] of Object.entries(vnode.props)) {
            if (key !== "children") {
                propsStr += renderAttribute(key, value);
            }
        }
        const childrenStr = await renderToString(vnode.props.children || []);
        const selfClosing = ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"];
        if (selfClosing.includes(tag.toLowerCase())) {
            return `<${tag}${propsStr}>`;
        }
        return `<${tag}${propsStr}>${childrenStr}</${tag}>`;
    }
    return "";
}
//# sourceMappingURL=index.js.map