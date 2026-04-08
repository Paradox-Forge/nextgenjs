import { $, derive } from "../reactivity/index.js";
import type { Accessor, Reader } from "../reactivity/index.js";
import type { Component, Renderable } from "../runtime/vnode.js";

export interface RouterOptions {
  routes: Array<{
    path: string;
    component: Component;
  }>;
}

export interface Router {
  currentPath: Accessor<string>;
  current: Reader<Component | null>;
  push(path: string): void;
}

export function createRouter(options: RouterOptions): Router {
  const currentPath = $(typeof window === "undefined" ? "/" : window.location.pathname);

  if (typeof window !== "undefined") {
    window.addEventListener("popstate", () => currentPath(window.location.pathname));
  }

  const current = derive<Component | null>(() => {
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

export function RouterView(props: { router: Router }): Renderable {
  return () => {
    const Current = props.router.current();
    return Current ? Current({}) : null;
  };
}
