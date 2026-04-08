const STYLE_ELEMENT_ID = "nextgenjs-runtime-styles";
const injectedRules = new Map<string, string>();

function isBrowser(): boolean {
  return typeof document !== "undefined";
}

function hash(input: string): string {
  let value = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    value ^= input.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return (value >>> 0).toString(36);
}

function resolveCss(
  strings: TemplateStringsArray,
  values: Array<string | number>
): string {
  return strings.reduce((accumulator, part, index) => {
    const value = index < values.length ? values[index] : "";
    return accumulator + part + value;
  }, "");
}

function ensureStyleElement(): HTMLStyleElement | null {
  if (!isBrowser()) {
    return null;
  }

  let styleElement = document.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null;
  if (!styleElement) {
    styleElement = document.createElement("style");
    styleElement.id = STYLE_ELEMENT_ID;
    const target = document.head || document.documentElement;
    target.appendChild(styleElement);
  }

  return styleElement;
}

function injectRule(key: string, rule: string): void {
  if (injectedRules.has(key)) {
    return;
  }

  injectedRules.set(key, rule);

  const styleElement = ensureStyleElement();
  if (!styleElement) {
    return;
  }

  styleElement.textContent = [...injectedRules.values()].join("\n");
}

function normalizeScopedRule(className: string, rule: string): string {
  const trimmed = rule.trim();
  if (!trimmed) {
    return "";
  }

  if (trimmed.includes("&")) {
    return trimmed.replaceAll("&", `.${className}`);
  }

  return `.${className} {\n${trimmed}\n}`;
}

export function css(
  strings: TemplateStringsArray,
  ...values: Array<string | number>
): string {
  const source = resolveCss(strings, values);
  const className = `ng-${hash(source)}`;
  const rule = normalizeScopedRule(className, source);

  if (rule) {
    injectRule(className, rule);
  }

  return className;
}

export function globalCss(
  strings: TemplateStringsArray,
  ...values: Array<string | number>
): void {
  const source = resolveCss(strings, values).trim();
  if (!source) {
    return;
  }

  injectRule(`global-${hash(source)}`, source);
}

export function getInjectedStyles(): string {
  return [...injectedRules.values()].join("\n");
}
