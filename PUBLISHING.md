# Publishing

This workspace publishes two packages:

- `nextgenjs`
- `nextgenjs-compiler`

## 1. Build

```bash
npm install
npm run build:packages
```

## 2. Verify package contents

```bash
npm pack --workspace packages/nextgenjs
npm pack --workspace packages/compiler
```

## 3. Publish

```bash
npm run publish:nextgenjs
npm run publish:compiler
```

## Consumer usage

```ts
import { $, render, css } from "nextgenjs";
import { nextgenJsxPlugin } from "nextgenjs-compiler";
```
