# Implementation plan

- Date: 2026-10-21
- Related: [PRD](../product/PRD.md) · [FRD](../product/FRD.md) · [Traceability](requirements-traceability.md) · [ADRs](../architecture/architecture-decision-records/README.md)

Work is tracked in YCadence, not in GitHub issues. Each pull request goes from a feature branch to `main`, is squash-merged, and must pass `bun run lint:check && bun run build && bun run type-check && bun run test`.

## Phase 1 (done)

| Pull request | Scope | Result |
| ------------ | ----- | ------ |
| markupme #1 | `@markupme/core`, `highlight`, `diagrams`, `themes`, the CLI (12 commands, config, exit codes, serve API, playground), the kitchen-sink example, CI | Merged |
| markupme #2 | SDLC docs, guides and the README | Merged |
| markupme #3 | VS Code extension (`packages/vscode`) and `@markupme/react` | Merged |
| markupme #4 | MarkupMe Studio (`apps/studio`, Vite + CodeMirror 6; [ADR 0007](../architecture/architecture-decision-records/0007-codemirror-studio-editor.md)) | Merged; experimental |
| markupme #7 to #11 | VS Code extension on the VS Code Marketplace and Open VSX (`vscode-publish.yml`, run by hand) | Published |
| markupme-qa | SDODS api and ui suites, then the static-site and Studio features | Merged; run by the `qa-smoke` job |

Releases: 0.1.0 and 0.1.1 on 2026-11-03, 0.2.0 on 2026-11-05, 0.2.1 on 2026-12-17, 1.0.0 and 1.0.1 on 2026-12-22 (see [CHANGELOG](../../CHANGELOG.md)). To release, set every `VERSION` and `package.json` to the new version and merge to `main`; `release.yml` publishes the `@markupme/*` packages in dependency order with provenance, only while the repository variable `RELEASE_ENABLED` is `true` and the `qa-smoke` job passes.

### CI

| Workflow | What it does |
| -------- | ------------ |
| `ci.yml` job `test` | `bun run lint:check` (Biome CI), `build`, `type-check`, `test`; `validate examples --strict --check-diagrams`; determinism check (renders `examples` standalone, the kitchen-sink AST and a `build` twice, then `diff -r`); packages the VS Code extension; `npm pack --dry-run` for each package and a check that the packed packages install a patched KaTeX. Node 24.22.1, Bun 1.4.0. |
| `ci.yml` job `qa-smoke` | The composite action `.github/actions/qa-smoke`: builds markupme, starts `markupme serve examples --port 4321`, checks out markupme-qa (`vars.QA_REF` or `main`), runs `sdods lint -p markupme --strict`, the api suite and the ui suite (Chromium, every `@smoke` scenario included), each run with `--min-scenarios` (at least 15 api / 23 ui scenarios) and `--fail-on-flaky`. Uploads the SDODS evidence. Named `e2e` before MKP-4. |
| `ci.yml` job `vscode-compat` | The extension's end-to-end tests in a real VS Code: the oldest version `engines.vscode` allows and the latest stable. |
| `ci.yml` job `gitleaks` | Secret scan of the full history. |
| `security.yml` | OSV-Scanner dependency scan, on pull requests, pushes to `main` and weekly (Mondays 06:41 UTC). The org security suite is private, and a public repository cannot call it. |
| `release.yml` | When package versions bump and `RELEASE_ENABLED` is `true`, runs the same `qa-smoke` job; `publish` and `vscode` need it, so a red markupme-qa suite blocks the release. Then builds and tests, publishes the `@markupme/*` packages in dependency order with npm provenance and tags them. Needs the `NPM_TOKEN` secret or trusted publishing. |
| `vscode-publish.yml` | Manual: packages the extension and publishes it to the VS Code Marketplace and Open VSX. |
| markupme-qa `e2e.yml` | The same SDODS suites from the QA repository, on its pull requests and nightly. |

### YCadence

MarkupMe work items use the `MKP` keys in YCadence. Phase 1 items were tracked in the `SDO` project (epic SDO-50).

## Phase 2

| Item | Notes | Gate |
| ---- | ----- | ---- |
| PDF output | Print the standalone page in headless Chromium (Playwright), or call Pandoc as an external program. Pandoc is GPL: call, never bundle. | `render -f pdf` stops exiting 64 only when a test renders the kitchen sink to a PDF with text, headings and diagrams. |
| DOCX output | Likely Pandoc or a DOCX writer from mdast; decide by spike. | Kitchen sink converts with headings, lists, tables, code and images; output opens in Word and LibreOffice. |
| MDX output | Compile only; never run MDX for untrusted documents. | A trust flag is required; the security tests cover MDX. |
| Rich-text editing | Milkdown or Tiptap, chosen by the RT-1 to RT-9 criteria in ADR 0007. | All criteria pass. |
| PNG diagram export | Through headless Chromium. | Test exports PNG for each provider. |
| Streaming parse, source maps | FR-A14, FR-B13. | Design ADR first. |

## Risks and mitigations

| # | Risk | Likelihood | Impact | Mitigation |
| - | ---- | ---------- | ------ | ---------- |
| R1 | A sanitizer bypass ships (new HTML trick, schema change, trusted handler that forgets to escape). | Medium | High | Security tests for every schema change; SVG sanitizer for all diagram output; handler escaping in review; private vulnerability reporting ([SECURITY.md](../../SECURITY.md)); keep `hast-util-sanitize` and `rehype-sanitize` current. |
| R2 | Capability claims run ahead of code (it happened once: three in-progress items were listed as built). | Medium | Medium | Now `planned (in progress)`; the SDODS scenario `Capabilities list built and planned features honestly` checks the table; add a unit test that every `built` capability maps to an existing package or command. |
| R3 | unified/remark major upgrades break plugins or types. | Medium | Medium | Exact version pins; the four-times-a-year dependency refresh with the full test run; the `as never` casts in `render/html.ts` are reviewed on every bump because the type-checker cannot see through them. |
| R4 | Mermaid bundle size or API changes. | Medium | Low | Mermaid runs only in the page; it is loaded only when needed; the provider output is just `<pre class="mermaid">`. |
| R5 | `@bpview/core` (Yarlis Blueprint) changes its API. | Medium | Medium | Same org; pinned version; the deterministic-SVG test catches breaks. |
| R6 | Graphviz WASM fails to load in some runtime (browser bundlers, edge runtimes). | Medium | Medium | Lazy import; failure becomes an `MM040` diagnostic, not a crash; document runtime limits in the SDK guide. |
| R7 | Kroki leaks private diagram source. | Low | High | Off by default; flag help text says it sends source; docs recommend self-hosting. |
| R8 | Round trips normalize author formatting and annoy users. | High | Low | `format` is explicit; `roundTrip` reports it; `toc --write` only rewrites through the serializer, which is documented. |
| R9 | Performance is too slow for live preview on large documents. | Medium | Medium | Targets in NFR-020 to NFR-024; add benchmarks; debounce in the playground (250 ms) and studio; caching for diagrams and highlighters. |
| R10 | Rich-text editor cannot keep MarkupMe syntax. | Medium | Medium | Defer behind measurable criteria (ADR 0007); source mode stays the reference. |
| R11 | The `@markupme` npm scope or the name is unavailable. | Low | High | Resolved: the `@markupme/*` packages are published under the scope (PRD open question 1). |
| R12 | SDODS suite lags behind the API. | Medium | Medium | The `qa-smoke` job runs markupme-qa on every markupme pull request (paired branches via `vars.QA_REF`) and before every release; `sdods run --min-scenarios` fails a run with too few scenarios. |
| R13 | Browser use of the core is only partly tested. | Medium | Medium | The studio (PR#4) renders with the core in the browser and the Studio scenarios exercise it; add a grep check for `node:` imports in CI. |
| R14 | The npm token leaks or expires. | Low | High | Rotated before the first publish (SDO-48, 0.1.0 published 2026-11-03); rotate on schedule with Yarlis Keep; `release.yml` uses provenance and can move to trusted publishing (`NPM_TRUSTED_PUBLISHING`). |

## Dependencies

| Dependency | Used by | Licence (basis) |
| ---------- | ------- | --------------- |
| unified, remark-*, rehype-*, micromark, mdast/hast utilities | core | MIT (general knowledge) |
| github-slugger, gemoji | core | ISC / MIT (general knowledge; re-check before release) |
| yaml, smol-toml | core | ISC / BSD-3-Clause (assumption; re-check) |
| KaTeX | core (direct `katex`; in-tree math plugins from `remark-math`, `micromark-extension-math` and `rehype-katex`, all MIT), cli (assets) | MIT (general knowledge) |
| Shiki | highlight | MIT (general knowledge) |
| `@bpview/core` | diagrams | Yarlis, same org |
| `@hpcc-js/wasm-graphviz` | diagrams | Apache-2.0 (assumption; Graphviz itself is EPL; re-check) |
| Mermaid | cli (copied asset), page runtime | MIT (general knowledge) |
| commander | cli | MIT (general knowledge) |
| playwright (optional peer) | cli `diagram -o` for Mermaid | Apache-2.0 (general knowledge) |

A licence scan (NFR-071) runs before the first release and replaces the "assumption" entries above.
