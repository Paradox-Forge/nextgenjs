import { Fragment, type Child, type Component, type VNode } from "./vnode.js";

export { Fragment };

function normalizeChildren(children: Child[]): Child[] {
  const normalized: Child[] = [];

  for (const child of children) {
    if (Array.isArray(child)) {
      normalized.push(...normalizeChildren(child));
    } else {
      normalized.push(child);
    }
  }

  return normalized;
}

function createVNode<P>(
  type: string | Component<P> | symbol,
  props: P | null,
  key: unknown
): VNode<P> {
  const nextProps = { ...(props ?? {}) } as P & { children?: Child[]; key?: unknown };
  if ("children" in nextProps && Array.isArray(nextProps.children)) {
    nextProps.children = normalizeChildren(nextProps.children);
  }
  if (key !== undefined) {
    nextProps.key = key;
  }
  return { type, props: nextProps };
}

export function jsx<P>(
  type: string | Component<P> | symbol,
  props: P | null,
  key?: unknown
): VNode<P> {
  return createVNode(type, props, key);
}

export const jsxs = jsx;
