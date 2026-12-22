# @markupme/themes

Stylesheet and page wrapper for [MarkupMe](https://github.com/YarlisAISolutions/markupme) output: light, dark and print CSS, a small script for copy buttons, the theme toggle and Mermaid, and `wrapDocument` for a standalone HTML page. ESM only, Node.js 22 or later.

## Install

```sh
npm install @markupme/themes
```

## Example

Save as `example.mjs` and run `node example.mjs`. It writes `page.html`.

```js
import { writeFileSync } from 'node:fs'
import { wrapDocument } from '@markupme/themes'

const page = wrapDocument({ body: '<h1>Guide</h1><p>Hello.</p>', title: 'Guide', theme: 'auto' })
writeFileSync('page.html', page)
```

`body` is inserted as it is, so pass HTML you trust, such as the sanitized output of `@markupme/core`. To use the stylesheet alone, import `@markupme/themes/markupme.css`.

## Docs

- [SDK guide: standalone pages](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/sdk.md#standalone-pages)
- [Project README](https://github.com/YarlisAISolutions/markupme#readme)

## License

MIT
