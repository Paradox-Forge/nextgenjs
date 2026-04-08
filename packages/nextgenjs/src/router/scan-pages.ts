import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

export interface RouteDefinition {
  path: string;
  file: string;
}

export function scanPages(pagesDir: string): RouteDefinition[] {
  const routes: RouteDefinition[] = [];

  function visit(dir: string): void {
    for (const entry of readdirSync(dir)) {
      const absolute = join(dir, entry);
      const stat = statSync(absolute);
      if (stat.isDirectory()) {
        visit(absolute);
        continue;
      }

      if (!/\.(tsx|ts|jsx|js)$/.test(entry)) {
        continue;
      }

      const routePath = `/${relative(pagesDir, absolute)
        .replace(/\.(tsx|ts|jsx|js)$/, "")
        .split(sep)
        .map((segment) => (segment === "index" ? "" : segment))
        .filter(Boolean)
        .join("/")}`;

      routes.push({
        path: routePath === "/" ? "/" : routePath.replace(/\/+/g, "/"),
        file: absolute
      });
    }
  }

  visit(pagesDir);
  return routes.sort((left, right) => left.path.localeCompare(right.path));
}
