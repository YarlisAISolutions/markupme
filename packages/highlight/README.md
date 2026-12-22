# @markupme/highlight

Syntax highlighting for [MarkupMe](https://github.com/YarlisAISolutions/markupme): a code block handler built on Shiki, with light and dark themes, titles, line numbers, highlighted lines and copy buttons. ESM only, Node.js 22 or later.

## Install

```sh
npm install @markupme/core @markupme/highlight
```

## Example

Save as `example.mjs` and run `node example.mjs`.

```js
import { render } from '@markupme/core'
import { highlightHandler } from '@markupme/highlight'

const source = '```ts title="a.ts" {1}\nconst a: number = 1\n```'
const { output } = await render(source, { codeBlocks: [highlightHandler()] })
console.log(output)
```

The output is highlighted HTML. Add the stylesheet from [`@markupme/themes`](https://github.com/YarlisAISolutions/markupme/tree/main/packages/themes) to style it.

## Docs

- [SDK guide: syntax highlighting](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/sdk.md#syntax-highlighting)
- [Project README](https://github.com/YarlisAISolutions/markupme#readme)

## License

MIT
