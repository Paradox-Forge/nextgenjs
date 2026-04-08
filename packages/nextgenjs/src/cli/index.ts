#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [, , command, target = "app"] = process.argv;

function scaffoldApp(root: string): void {
  mkdirSync(join(root, "src"), { recursive: true });
  mkdirSync(join(root, "pages"), { recursive: true });

  writeFileSync(
    join(root, "package.json"),
    JSON.stringify(
      {
        name: target,
        private: true,
        type: "module",
        scripts: {
          dev: "vite",
          build: "vite build"
        },
        dependencies: {
          nextgenjs: "^1.0.9",
          "nextgenjs-compiler": "^1.0.8"
        },
        devDependencies: {
          "typescript": "^5.8.3",
          "vite": "^6.3.5"
        }
      },
      null,
      2
    )
  );

  writeFileSync(
    join(root, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          jsx: "preserve"
        },
        include: ["src", "pages", "vite.config.ts"]
      },
      null,
      2
    )
  );

  writeFileSync(
    join(root, "vite.config.ts"),
    `import { defineConfig } from "vite";
import { nextgenJsxPlugin } from "nextgenjs-compiler";

export default defineConfig({
  plugins: [nextgenJsxPlugin()]
});
`
  );

  writeFileSync(
    join(root, "index.html"),
    `<!doctype html>
<html lang="en">
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`
  );

  writeFileSync(
    join(root, "src", "main.tsx"),
    `import "./app.css";
import { $, css, render } from "nextgenjs";

const buttonClass = css\`
  background: #111827;
  color: white;
  border: 0;
  border-radius: 999px;
  padding: 1rem 1.25rem;
  cursor: pointer;
\`;

function App() {
  const count = $(0);

  return (
    <main class="shell">
      <button class={buttonClass} click={() => count((value) => value + 1)}>
        {count()}
      </button>
    </main>
  );
}

render(<App />, document.getElementById("app")!);
`
  );

  writeFileSync(
    join(root, "src", "app.css"),
    `.shell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: "Segoe UI", sans-serif;
}
`
  );

  writeFileSync(
    join(root, "src", "env.d.ts"),
    `/// <reference types="nextgenjs" />

declare module "*.css" {
  const value: string;
  export default value;
}
`
  );
}

if (command === "create") {
  scaffoldApp(resolve(process.cwd(), target));
  console.log(`NextGenJS app created at ${target}`);
} else {
  console.log("Usage: nextgen create <app-name>");
}
