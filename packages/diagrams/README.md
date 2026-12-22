# @markupme/diagrams

Diagrams as code for [MarkupMe](https://github.com/YarlisAISolutions/markupme): Blueprint and Graphviz blocks become sanitized inline SVG, Mermaid blocks are prepared for rendering in the page, and PlantUML, Structurizr and C4 work through a Kroki server you configure. ESM only, Node.js 22 or later.

## Install

```sh
npm install @markupme/core @markupme/diagrams
```

## Example

Save as `example.mjs` and run `node example.mjs`.

```js
import { render } from '@markupme/core'
import { diagramHandler } from '@markupme/diagrams'

const source = '```dot\ndigraph { a -> b }\n```'
const { output, diagnostics } = await render(source, { codeBlocks: [diagramHandler()] })
console.log(output)
console.log(diagnostics.length)
```

The output contains an inline `<svg>`, and there are 0 diagnostics.

## Docs

- [SDK guide: diagrams](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/sdk.md#diagrams)
- [Security](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/security.md)
- [Project README](https://github.com/YarlisAISolutions/markupme#readme)

## License

MIT
