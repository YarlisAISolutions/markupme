# @markupme/cli

The `markupme` command from [MarkupMe](https://github.com/YarlisAISolutions/markupme): render Markdown to HTML, Markdown, AST or text with diagrams and highlighting, lint, format, build tables of contents and static sites, and preview with live reload. Node.js 22 or later.

## Install

```sh
npm install -g @markupme/cli
markupme --help
```

## Example

```sh
printf '# Hello\n\nSome **bold** text.\n' > hello.md
markupme validate hello.md
markupme render hello.md --standalone -o hello.html
```

`validate` lints the file, and `render` writes `hello.html`, a full page with styles and dark mode.

## Docs

- [CLI reference](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/cli.md)
- [Syntax and lint rules](https://github.com/YarlisAISolutions/markupme/blob/main/docs/guide/syntax.md)
- [Project README](https://github.com/YarlisAISolutions/markupme#readme)

## License

MIT
