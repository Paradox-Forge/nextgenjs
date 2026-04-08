import { parse } from "@babel/parser";
import _generate from "@babel/generator";
import _traverse from "@babel/traverse";
import * as t from "@babel/types";
import type { Plugin } from "vite";
import type { NodePath } from "@babel/traverse";

const generate = (typeof _generate === "function" ? _generate : (_generate as any).default) as typeof _generate;
const traverse = (typeof _traverse === "function" ? _traverse : (_traverse as any).default) as typeof _traverse;

function isEventProp(name: string): boolean {
  const commonEvents = new Set([
    "click", "input", "change", "submit", "focus", "blur", 
    "keydown", "keyup", "keypress", "mouseenter", "mouseleave"
  ]);
  return name.startsWith("on") || commonEvents.has(name.toLowerCase());
}

function isComponentTag(
  name: t.JSXIdentifier | t.JSXMemberExpression | t.JSXNamespacedName
): boolean {
  if (t.isJSXIdentifier(name)) {
    return /^[A-Z]/.test(name.name);
  }

  if (t.isJSXMemberExpression(name)) {
    return true;
  }

  return false;
}

function runtimeImport(): t.ImportDeclaration {
  return t.importDeclaration(
    [
      t.importSpecifier(t.identifier("jsx"), t.identifier("jsx")),
      t.importSpecifier(t.identifier("jsxs"), t.identifier("jsxs")),
      t.importSpecifier(t.identifier("Fragment"), t.identifier("Fragment"))
    ],
    t.stringLiteral("nextgenjs")
  );
}

function wrapExpression(expression: t.Expression, eventLike = false): t.Expression {
  if (eventLike) {
    return expression;
  }

  if (t.isArrowFunctionExpression(expression) || t.isFunctionExpression(expression)) {
    return expression;
  }

  return t.arrowFunctionExpression([], expression);
}

function buildProps(
  attributes: (t.JSXAttribute | t.JSXSpreadAttribute)[],
  isComponent: boolean
): t.Expression | null {
  if (attributes.length === 0) {
    return null;
  }

  const props: Array<t.ObjectProperty | t.SpreadElement> = [];

  for (const attribute of attributes) {
    if (t.isJSXSpreadAttribute(attribute)) {
      props.push(t.spreadElement(attribute.argument));
      continue;
    }

    const name = (attribute.name.name as string) ?? "";
    if (!attribute.value) {
      props.push(t.objectProperty(t.identifier(name), t.booleanLiteral(true)));
      continue;
    }

    if (t.isStringLiteral(attribute.value)) {
      props.push(t.objectProperty(t.identifier(name), attribute.value));
      continue;
    }

    if (t.isJSXExpressionContainer(attribute.value)) {
      const expression = attribute.value.expression;
      if (!t.isExpression(expression)) {
        continue;
      }

      props.push(
        t.objectProperty(
          t.identifier(name),
          isComponent ? expression : wrapExpression(expression, isEventProp(name))
        )
      );
    }
  }

  return t.objectExpression(props);
}

function transformChild(
  child: t.JSXElement | t.JSXFragment | t.JSXText | t.JSXExpressionContainer,
  wrapDynamic: boolean
): t.Expression | null {
  if (t.isJSXText(child)) {
    const normalized = child.value.replace(/\s+/g, " ").trim();
    return normalized ? t.stringLiteral(normalized) : null;
  }

  if (t.isJSXExpressionContainer(child)) {
    if (!t.isExpression(child.expression)) {
      return null;
    }
    return wrapDynamic ? wrapExpression(child.expression) : child.expression;
  }

  if (t.isJSXFragment(child)) {
    return buildJsxCall(t.jsxIdentifier("Fragment"), [], child.children);
  }

  return buildElement(child);
}

function buildTagName(
  name: t.JSXIdentifier | t.JSXMemberExpression | t.JSXNamespacedName
): t.Expression {
  if (t.isJSXIdentifier(name)) {
    if (/^[a-z]/.test(name.name)) {
      return t.stringLiteral(name.name);
    }
    return t.identifier(name.name);
  }

  if (t.isJSXMemberExpression(name)) {
    const object = buildTagName(name.object);
    const property = buildTagName(name.property);
    if (!t.isIdentifier(property)) {
      throw new Error("Unsupported JSX member expression.");
    }
    if (!t.isIdentifier(object) && !t.isMemberExpression(object)) {
      throw new Error("Unsupported JSX member expression object.");
    }
    return t.memberExpression(object, property);
  }

  return t.stringLiteral(`${name.namespace.name}:${name.name.name}`);
}

function buildJsxCall(
  name: t.JSXIdentifier | t.JSXMemberExpression | t.JSXNamespacedName,
  attributes: (t.JSXAttribute | t.JSXSpreadAttribute)[],
  rawChildren: (t.JSXText | t.JSXExpressionContainer | t.JSXSpreadChild | t.JSXElement | t.JSXFragment)[]
): t.CallExpression {
  const isComponent = isComponentTag(name);
  const children = rawChildren
    .filter((entry): entry is Exclude<typeof entry, t.JSXSpreadChild> => !t.isJSXSpreadChild(entry))
    .map((entry) => transformChild(entry, !isComponent))
    .filter((entry): entry is t.Expression => entry !== null);
  const props = buildProps(attributes, isComponent);
  const finalProps =
    props === null && children.length === 0
      ? t.nullLiteral()
      : t.objectExpression([
          ...(props && t.isObjectExpression(props) ? props.properties : props ? [t.spreadElement(props)] : []),
          ...(children.length > 0
            ? [t.objectProperty(t.identifier("children"), t.arrayExpression(children))]
            : [])
        ]);

  return t.callExpression(children.length > 1 ? t.identifier("jsxs") : t.identifier("jsx"), [
    buildTagName(name),
    finalProps,
    t.identifier("undefined")
  ]);
}

function buildElement(node: t.JSXElement): t.CallExpression {
  return buildJsxCall(node.openingElement.name, node.openingElement.attributes, node.children);
}

export function transformNextGenJsx(code: string, id = "component.tsx"): string {
  const ast = parse(code, {
    sourceType: "module",
    sourceFilename: id,
    plugins: ["jsx", "typescript"]
  });

  let needsRuntime = false;

  traverse(ast, {
    JSXElement(path: NodePath<t.JSXElement>) {
      needsRuntime = true;
      path.replaceWith(buildElement(path.node));
    },
    JSXFragment(path: NodePath<t.JSXFragment>) {
      needsRuntime = true;
      path.replaceWith(buildJsxCall(t.jsxIdentifier("Fragment"), [], path.node.children));
    }
  });

  if (needsRuntime) {
    ast.program.body.unshift(runtimeImport());
  }

  return generate(ast as any, { sourceMaps: true, sourceFileName: id }, code).code;
}

export function nextgenJsxPlugin(): Plugin {
  return {
    name: "nextgenjs-jsx",
    enforce: "pre",
    config() {
      return {
        esbuild: {
          jsx: "preserve"
        },
        optimizeDeps: {
          esbuildOptions: {
            jsx: "preserve"
          }
        }
      };
    },
    transform(code, id) {
      if (!/\.(jsx|tsx|ts|js)$/.test(id) || id.includes("node_modules")) {
        return null;
      }

      if (!code.includes("<")) {
        return null;
      }

      return {
        code: transformNextGenJsx(code, id),
        map: null
      };
    }
  };
}
