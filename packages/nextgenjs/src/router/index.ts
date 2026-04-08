import { $, derive, untrack } from "../reactivity/index.js";
import type { Accessor, Reader } from "../reactivity/index.js";
import type { Component, Renderable } from "../runtime/vnode.js";

export interface Route {
  path: string;
  component: Component;
  children?: Route[];
  beforeEnter?: (to: string, from: string, next: (path?: string) => void) => void;
}

export interface RouterOptions {
  routes: Route[];
}

export interface MatchedRoute {
  route: Route;
  params: Record<string, string>;
}

export interface Router {
  currentPath: Accessor<string>;
  matched: Reader<MatchedRoute[]>;
  push(path: string): void;
}

function matchRoutes(routes: Route[], path: string, parentPath = ""): MatchedRoute[] {
  for (const route of routes) {
    const fullPath = (parentPath + "/" + route.path).replace(/\/+/g, "/");
    const regexPath = fullPath.replace(/:(\w+)/g, "([^/]+)").replace(/\//g, "\\/");
    const regex = new RegExp(`^${regexPath}(?:\\/|$)`);
    const match = path.match(regex);

    if (match) {
      const params: Record<string, string> = {};
      const paramNames = [...fullPath.matchAll(/:(\w+)/g)].map(m => m[1]);
      paramNames.forEach((name, i) => {
        params[name] = match[i + 1];
      });

      const matched: MatchedRoute[] = [{ route, params }];
      
      if (route.children) {
        const childMatches = matchRoutes(route.children, path, fullPath);
        if (childMatches.length > 0) {
          return matched.concat(childMatches);
        }
      }
      
      // If no children or no child match, but this route matches perfectly
      if (match[0] === path || match[0] === path + "/") {
        return matched;
      }
    }
  }
  return [];
}

export function createRouter(options: RouterOptions): Router {
  const currentPath = $(typeof window === "undefined" ? "/" : window.location.pathname);

  if (typeof window !== "undefined") {
    window.addEventListener("popstate", () => {
      const from = untrack(() => currentPath());
      const to = window.location.pathname;
      handleTransition(to, from);
    });
  }

  const matched = derive<MatchedRoute[]>(() => {
    return matchRoutes(options.routes, currentPath());
  });

  function handleTransition(to: string, from: string) {
    const matches = matchRoutes(options.routes, to);
    const lastMatch = matches[matches.length - 1];

    if (lastMatch?.route.beforeEnter) {
      lastMatch.route.beforeEnter(to, from, (nextPath) => {
        if (typeof nextPath === "string") {
          push(nextPath);
        } else {
          currentPath(to);
        }
      });
    } else {
      currentPath(to);
    }
  }

  function push(path: string) {
    const from = untrack(() => currentPath());
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", path);
    }
    handleTransition(path, from);
  }

  return {
    currentPath,
    matched,
    push
  };
}

// Global depth for RouterView to know which matched route to render
let routerViewDepth = 0;

export function RouterView(props: { router: Router }): Renderable {
  return () => {
    const matches = props.router.matched();
    const depth = routerViewDepth;
    const match = matches[depth];

    if (!match) return null;

    routerViewDepth++;
    const result = match.route.component({ 
      params: match.params,
      router: props.router 
    });
    routerViewDepth--;

    return result;
  };
}
