import { $, derive } from "../../reactivity/src/index.js";
export function createRouter(options) {
    const currentPath = $(typeof window === "undefined" ? "/" : window.location.pathname);
    if (typeof window !== "undefined") {
        window.addEventListener("popstate", () => currentPath(window.location.pathname));
    }
    const current = derive(() => {
        const match = options.routes.find((route) => route.path === currentPath());
        return match?.component ?? null;
    });
    return {
        currentPath,
        current,
        push(path) {
            if (typeof window !== "undefined") {
                window.history.pushState({}, "", path);
            }
            currentPath(path);
        }
    };
}
export function RouterView(props) {
    return () => {
        const Current = props.router.current();
        return Current ? Current({}) : null;
    };
}
//# sourceMappingURL=index.js.map