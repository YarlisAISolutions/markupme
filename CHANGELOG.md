# Changelog

All notable changes to the `@markupme/*` packages. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed

- Rendered Mermaid diagrams have an accessible name again. Mermaid 13 gives its SVG `role="img"` with no name unless the source sets `accTitle`, which axe reports as `svg-img-alt` (serious). The page runtime, Studio and the VS Code preview now add an `aria-label` such as "Mermaid flowchart diagram" (or "Mermaid diagram error") when Mermaid did not supply one; an `accTitle` still wins.

## [1.0.1] - 2026-12-22

Patch release for all six `@markupme/*` packages, so that each npm page has a README and each tarball carries the licence (MKP-17). There is no code change beyond the version strings.

### Fixed

- Every package ships a `README.md` and the MIT `LICENSE` file. In 1.0.0 only `@markupme/react` had a README and none had the licence file. A test now fails when a published package lacks either.

### Changed

- All six `@markupme/*` npm packages are 1.0.1 and pin each other at 1.0.1. The VS Code extension stays 1.0.0.

## [1.0.0] - 2026-12-22

First stable release of all six `@markupme/*` packages and the VS Code extension (MKP-5). From 1.0.0 on, MarkupMe follows the promise in `docs/api-stability.md`: a minor or patch release never removes or renames a **stable** export, command, flag, exit code, diagnostic code, config key or `SCHEMA_VERSION`, or changes its meaning; that needs a new major version. **Experimental** items (behind the `experimental` subpaths, and `markupme diff` and MarkupMe Studio in `markupme capabilities`) may still change in a minor release. Stable and experimental exports are the same as in 0.2.1, so upgrading from 0.2.x needs no code change. Beyond the dependency updates merged since 0.2.1, there is no code change.

### Changed

- All six `@markupme/*` npm packages are 1.0.0 and pin each other at 1.0.0.
- `markupme-vscode` is 1.0.0 and bundles the 1.0.0 packages; it now follows the same version as the npm packages.
- `api/exports.snapshot.json` records major version 1, so the API surface test refuses any removal or rename of a stable item until the next major version.
- README and the CLI and SDK guides no longer say the packages are not on npm yet; they have been on npm since 0.1.0.

## [0.2.1] - 2026-12-17

Patch release for all six `@markupme/*` packages. It validates npm trusted publishing (OIDC): `release.yml` publishes without the `NPM_TOKEN` secret when the repository variable `NPM_TRUSTED_PUBLISHING` is `true`. Beyond the fix below and the dependency updates merged since 0.2.0, there is no code change.

### Changed

- All six `@markupme/*` npm packages are 0.2.1 and pin each other at 0.2.1.

### Fixed

- `@markupme/themes`: the page's theme button is now named "Theme: toggle dark mode", so its accessible name starts with its visible text "Theme" (WCAG 2.5.3; axe 4.14 reports `label-content-name-mismatch` on the old "Toggle dark mode" name).

## [0.2.0] - 2026-11-05

First release from `main` after 0.1.1. It is a minor version because the experimental-subpath move below breaks 0.1.x consumers that import experimental exports from a package root. It also carries the 0.1.1 KaTeX fix (MKP-7). `release.yml` refuses to publish anything below 0.2.0 from `main` (MKP-8).

### Changed

- All six `@markupme/*` npm packages are 0.2.0 and pin each other at 0.2.0. Migrating from 0.1.x only matters if you import an experimental export; stable exports are unchanged (MKP-8).

- **Breaking for experimental exports only:** the exports `docs/api-stability.md` marks experimental moved from the package roots to an `experimental` subpath, so an import says what it relies on. Update imports: `diff` and `BlockChange` to `@markupme/core/experimental`; `providersFromIds`, `codeBlockHandlers`, `extractDiagrams` and their types to `@markupme/diagrams/experimental`; `renderToTree`, `treeToReact`, `htmlToReact` and `MarkdownTree` to `@markupme/react/experimental`; `createPipeline`, `mergeConfig`, `renderPage`, `startServer` and `CAPABILITIES` to `@markupme/cli/experimental`. Stable exports are unchanged, and CLI commands stay where they are (`markupme diff`). The API surface test now covers the subpaths and fails when an experimental export sits in a package root (MKP-6).

## [0.1.1] - 2026-11-03

Security release for 0.1.x. It does not include the experimental-subpath move on `main` (MKP-6), which is breaking for experimental exports and will ship in 0.2.0.

### Security

- `@markupme/core` installed from npm no longer gets KaTeX 0.16 (GHSA-238p-pmpm-9mq7). 0.1.0 had no direct `katex` dependency: `rehype-katex` 7.0.1 and `remark-math` 6.0.0 (through `micromark-extension-math` 3.1.0) declare `katex ^0.16.0`, and the root `overrides` that pinned 0.19.1 here do not apply to consumers. Core now depends on `katex` 0.19.1 directly and does the same work in-tree: `render/katex.ts` (from `rehype-katex` 7.0.1) and `plugins/math.ts` with `plugins/math-syntax.ts` (the `remark-math` plugin and the `micromark-extension-math` tokenizers, MIT). Rendered HTML, the AST, diagnostics and serialized Markdown are unchanged. A clean `npm i @markupme/core` now resolves only `katex@0.19.1` (MKP-7).
- CI packs all six packages, installs them into an empty project and fails if any KaTeX in the tree is older than 0.18.2; a core test checks the dependency list. The ported files' MIT notices are in `packages/core/THIRD-PARTY-NOTICES.md`.

### Changed

- All packages are 0.1.1 and pin each other at 0.1.1, so `@markupme/cli`, `@markupme/react`, `@markupme/diagrams` and `@markupme/highlight` pull the fixed core. `@markupme/themes` has no code change.

## [0.1.0] - 2026-11-03

First version, published to npm.

### Added

- `@markupme/core`: CommonMark and GFM parsing on unified/remark; YAML and TOML frontmatter; GitHub alerts; directives (callouts, `details`, `figure`, `columns`, `kbd`, `abbr`, `mark`, `sub`, `sup`, `badge`, `toc`, `br`); GitHub-style heading ids with `{#custom-id}`; TOC markers; opt-in math (KaTeX) and emoji.
- Document model `MarkupMeDocument` with `schemaVersion: 1`, positions and diagnostics.
- HTML rendering sanitized by default, with trusted code block output inserted after sanitizing; Markdown, JSON AST and plain-text output.
- Themes: Graphviz and Blueprint diagrams sit on a white paper card in dark mode (`--mm-diagram-paper`).
- `validate` with ten lint rules (MM001, MM002, MM004, MM005, MM006, MM008, MM012, MM013, MM015, MM016), plugin rules and severity overrides.
- `transform`, `serialize`, `roundTrip`, `query`, `outline`, `diff`, `stats`.
- `@markupme/highlight`: Shiki highlighting with dual themes, titles, line numbers, line highlights and copy buttons.
- `@markupme/diagrams`: provider interface; Yarlis Blueprint and Graphviz (WebAssembly) to SVG; Mermaid for the browser; opt-in Kroki for PlantUML, C4, Structurizr, D2 and more; SVG sanitizer; SHA-256 cache.
- `@markupme/themes`: light, dark and print CSS, page runtime (copy, theme toggle, Mermaid), `wrapDocument`.
- `@markupme/cli`: `init`, `render`, `validate`/`lint`, `format`/`fmt`, `toc`, `build`, `serve`/`preview` (live reload, playground, JSON API), `diagram`, `parse`, `stats`, `diff`, `capabilities`; `markupme.config.json`; exit codes 0/1/2/3/64; GitHub Actions annotations.
- Documentation: guides, PRD, BRD, FRD, NFR, acceptance criteria, ADRs 0001–0008, implementation plan, traceability, competitive analysis.

- Task list checkboxes get an accessible name (`Completed task: …` / `Open task: …`).
- `POST /api/render` accepts `lint: true` to add lint diagnostics; the playground uses it.
- CI: `ci.yml` (lint, build, type-check, tests, strict example validation, determinism diff, pack dry-run, SDODS e2e, gitleaks), `security.yml`, `release.yml` (npm publish with provenance).

### Changed

- Public API frozen for 1.0: `docs/api-stability.md` marks every export, command, flag, exit code and config key stable or experimental, `test/api-surface.test.ts` checks the built packages against `api/exports.snapshot.json`, and `markupme capabilities` has an `experimental` status (Structural diff, MarkupMe Studio) (MKP-3).
- CI: the `e2e` job is now `qa-smoke` (a composite action shared with `release.yml`); the release workflow's `publish` and `vscode` jobs need it, so nothing is published while the markupme-qa suites are red (MKP-4).
- VS Code extension (`markupme-vscode`): live preview with diagrams under a strict CSP, export HTML, insert/update TOC, opt-in formatter, diagnostics in the Problems panel.
- `@markupme/react`: `<Markdown>`, `useMarkdown` and `renderToReact`, sanitized like the HTML output.
- MarkupMe Studio (`apps/studio`): browser editor with live preview, diagrams, outline, problems, command palette, autosave, import and export, themes and focus mode.
- Plugin `rehype` hooks run on the hast tree before sanitizing.
- Shared helpers instead of copies: `escapeHtml` in `@markupme/core` (re-exported by `@markupme/highlight`); `providersFromIds` (provider ids to providers, with problems reported rather than thrown) and `codeBlockHandlers` (diagrams first, then highlighting) in `@markupme/diagrams`, used by the CLI and the VS Code extension. The VS Code `createPipeline` now reports a diagram provider id it skips to its `onWarning` callback (default `console.warn`, which reaches only the developer-tools console) instead of ignoring it silently; ids from the extension settings are already filtered, so this only affects direct callers.
- The `TocOptions.title` doc comment now says it sets the TOC's `aria-label` (default "Table of contents").

### Security

- `markupme serve` no longer serves dotfiles or dot folders (`.env`, `.git/…`): they return 404, as the file listing already hid them.
- `markupme serve` refuses requests whose `Host` header is not `localhost`, a `*.localhost` name, an IP address or the `--host` value (403), so a DNS rebinding page cannot read the served folder.
- `markupme serve` answers 500 for a file it cannot read instead of crashing.
- KaTeX 0.18.11 (GHSA-238p-pmpm-9mq7), the same version Mermaid uses; `@azure/msal-node` 7.1.1 through a root override (GHSA-xcx6-jx8p-x3h5, pulled in by `@vscode/vsce`). Both fixes apply inside this repository only: root `overrides` are ignored when someone installs a published package, so `@markupme/core` installed from npm still gets KaTeX 0.16 through `rehype-katex` 7.0.1. Known issue in the published 0.1.0, fixed in 0.1.1 (MKP-7).
