declare module "@babel/generator" {
  import type { File } from "@babel/types";

  interface GenerateResult {
    code: string;
    map: unknown;
  }

  export default function generate(
    ast: File,
    options?: Record<string, unknown>,
    code?: string
  ): GenerateResult;
}

declare module "@babel/traverse" {
  import type { NodePath, TraverseOptions } from "@babel/types";
  import type { Node } from "@babel/types";

  export type { NodePath };

  export default function traverse(
    parent: Node,
    opts?: TraverseOptions<Node>,
    scope?: unknown,
    state?: unknown,
    parentPath?: NodePath
  ): void;
}
