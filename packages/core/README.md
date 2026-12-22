# @markupme/core

The engine behind [MarkupMe](https://github.com/YarlisAISolutions/markupme): parses CommonMark + GFM into a typed document model, renders HTML that is sanitized by default, serializes back to Markdown, lints and builds tables of contents. ESM only, Node.js 22 or later.

## Install

```sh
npm install @markupme/core
```

## Example

Save as `example.mjs` and run `node example.mjs`.

```js
import { parse, render, validate } from '@markupme/core'

const doc = parse('# Hello\n\nSome **bold** text.<script>alert(1)</script>')
const { output, title } = await render(doc)
console.log(title)
console.log(output)
console.log(validate('[x](#nope)').map((d) => d.code))
```

The `<script>` element is not in the output, and `validate` reports `MM004`, a link to a heading that does not exist.

## Docs

- [SDK guide](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/sdk.md)
- [Syntax and lint rules](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/syntax.md)
- [Security](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/security.md)
- [API stability](https://github.com/YarlisAISolutions/markupme/blob/main/docs/api-stability.md)

## License

MIT
