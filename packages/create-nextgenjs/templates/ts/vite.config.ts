import { defineConfig } from "vite";
import { nextgenJsxPlugin } from "nextgenjs-compiler";

export default defineConfig({
  plugins: [nextgenJsxPlugin()]
});
