import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
export function scanPages(pagesDir) {
    const routes = [];
    function visit(dir) {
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
//# sourceMappingURL=scan-pages.js.map