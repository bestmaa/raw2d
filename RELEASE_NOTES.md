# Raw2D Release Notes

## v1.26.1 - Runtime Integrity Fixes

Raw2D v1.26.1 makes scene ownership and WebGL static batching safer without hiding either pipeline.

- Group hierarchies reject indirect cycles, and the render pipeline reports corrupted custom cycles instead of overflowing the stack.
- Scene and group attachments now enforce one explicit parent and require remove-before-add reparenting.
- WebGL static cache keys now include each render item's world transform, so moving a parent cannot reuse stale child vertices.
- Vite and docs-audit paths now use file-URL conversion that works on Windows, WSL shares, and POSIX builds.
- Group2D docs now show a complete Canvas setup and document lifecycle ownership rules.
- Every published Raw2D package and internal Raw2D dependency pin is aligned at `1.26.1`.

## v1.26.0 - Integrated Product Experience

Raw2D v1.26.0 connects the engine, documentation, practical recipes, and visual Studio into one cohesive product.

- Replaced the public `/studio` placeholder with the complete Raw2D Studio while keeping its standalone build.
- Redesigned documentation around collapsible navigation, beginner paths, visible code, quick starts, and responsive reading.
- Redesigned Studio as a compact professional workspace with grouped tools, responsive panels, project status, and a live generated-code dock.
- Added practical Canvas, interaction, React, and Studio-to-code recipes with focused regression coverage.
- Updated all published packages together to `1.26.0` and refreshed the verified build toolchain.

## v1.25.5 - Raw2D v1 Candidate

Raw2D v1.25.5 is the Phase 33 release candidate and publish pass for the v1 hardening line.

- Bumped every Raw2D workspace package together to `1.25.5`.
- Hardened the GitHub publish workflow with package readiness, consumer install, and CDN pinned dry-run checks before npm publish.
- Publish order now follows package dependency boundaries so focused packages are published before packages that depend on them.

## v1.25.4 - v1 Bug Bash

Raw2D v1.25.4 runs the final v1 bug bash across docs, examples, Studio, React, MCP, Canvas, WebGL, and package readiness.

- Added a v1 bug bash report so release-candidate checks have one source of truth.
- Reverified browser docs, examples, Studio entry points, package audits, CDN pinned URLs, and consumer install smokes.
- All Raw2D workspace packages are fixed-version bumped to `1.25.4`.

## v1.25.3 - v1 Docs Polish

Raw2D v1.25.3 polishes the v1 user path across beginner docs, Hinglish parity, and release checklists.

- Start Here and Beginner Path now connect first render learning to API freeze, migration, package readiness, and v1 release checklists.
- v1 release checklists now include `audit:package`, fresh consumer install smokes, focused CDN verification, and package readiness language.
- All Raw2D workspace packages are fixed-version bumped to `1.25.3`.

## v1.25.2 - Final Package Readiness Audit

Raw2D v1.25.2 adds the final package readiness audit for the v1 hardening pass.

- Added `npm run audit:package` to check every public package for fixed versions, Raw2D dependency pins, package files, tarball size, unpacked size, entry gzip size, tree-shaking metadata, CDN entry paths, and fresh install scripts.
- Documented the package readiness audit in English and Hinglish docs and registered it in the docs navigation.
- All Raw2D workspace packages are fixed-version bumped to `1.25.2`.

## v1.25.1 - Renderer Parity Matrix

Raw2D v1.25.1 adds a browser-visible Canvas/WebGL parity matrix for the final v1 hardening pass.

- `/visual-test` now exposes `window.__raw2dPixelResult.matrix` with per-object Canvas and WebGL status, hash, and colored pixel counts.
- The matrix covers `Rect`, `Circle`, `Ellipse`, `Arc`, `Line`, `Polyline`, `Polygon`, `ShapePath`, `Sprite`, `Text2D`, and `Group2D`.
- Browser, docs, plugin, and MCP visual-check tests now point at the parity matrix instead of stale renderer-test paths.
- All Raw2D workspace packages are fixed-version bumped to `1.25.1`.

## v1.25.0 - Public API Freeze

Raw2D v1.25.0 freezes the public API surface before the v1 release candidate.

### Added

- Expanded API freeze docs covering every published package, documented aliases, package boundaries, and migration-note rules.
- Stronger public option-name type checks for Canvas, WebGL, and effects surfaces.
- Package dependency metadata coverage for public type imports such as Canvas effects.
- Migration notes clarifying that `Canvas` remains a `CanvasRenderer` compatibility alias and `raw2d-react-fiber` is separate from `raw2d-react`.
- Fixed focused WebGL install smoke coverage so local `raw2d-effects` tarballs are installed with local WebGL tarballs.

### Verification

- Full test suite.
- Public surface, export map, metadata, and type audits.
- Docs production build.
- Workspace package dry-run.
- CDN pinned dry-run.

## v1.24.5 - Studio Advanced Editing Phase

Raw2D v1.24.5 publishes the Studio advanced editing phase.

### Added

- Studio grouping and ungrouping with visible `Group2D`-style hierarchy and child world-position preservation.
- Studio duplication, alignment, distribution, and snap-to-grid helpers as explicit commands.
- Studio zoom-to-selection, fit-to-scene, and read-only minimap helpers for larger scenes.
- Stable `raw2d-studio-clipboard` copy and paste payloads with validation, id remapping, and safe asset metadata.
- English and Hinglish documentation for advanced editing workflows and keyboard accessibility.

### Verification

- Full test suite.
- Browser smoke suite.
- Consumer install smoke tests including MCP and React packages.
- Docs production build.
- Workspace package dry-run.
- CDN pinned dry-run.
- Browser route checks for Studio advanced editing and accessibility docs.

## v1.23.4 - MCP Studio Automation Phase

Raw2D v1.23.4 publishes the MCP Studio automation phase.

### Added

- MCP scene edit plans for Studio-safe create, update, delete, reorder, and asset-reference operations.
- Studio scene JSON validation for assets, commands, duplicate IDs, and renderer-specific warnings.
- Generated Studio examples that round-trip through save/load and renderer adapter checks.
- English and Hinglish documentation for MCP Studio automation boundaries and agent-safe workflows.
- MCP README coverage for edit plans, Studio validation, generated examples, and tool boundaries.

### Verification

- Full test suite.
- Browser smoke suite.
- Consumer install smoke tests including MCP and React packages.
- Docs production build.
- Workspace package dry-run.
- CDN pinned dry-run.

## v1.22.5 - React Fiber Phase

Raw2D v1.22.5 publishes the React Fiber package phase.

### Added

- `raw2d-react-fiber` as a separate package with an explicit custom reconciler boundary.
- Host config helpers for Rect, Circle, Line, Text2D, Sprite, and Group2D instances without copying PixiJS or Phaser APIs.
- Lifecycle-safe Sprite texture handling for external textures, owned textures, and `AssetGroup` lookups.
- Optional interaction bridge helpers that connect React-managed Raw2D objects to selection, camera, and controller workflows.
- Runnable React Fiber example and migration docs for moving from the older `raw2d-react` helpers.

### Verification

- Full test suite.
- Browser smoke suite.
- React consumer install smoke tests including `raw2d-react-fiber`.
- Docs production build.
- Workspace package dry-run.
- CDN pinned dry-run.

## v1.20.5 - Effects Foundation Phase

Raw2D v1.20.5 publishes the effects foundation phase.

### Added

- `raw2d-effects` descriptor factories and validation helpers for opacity, blur, grayscale, and shadow.
- Canvas effect application through explicit renderer hooks while keeping scene objects renderer-neutral.
- WebGL effect pass planning that separates draw-batch alpha work from framebuffer shader-pass work.
- `/examples/effects-basic/` showing Canvas-first effect behavior and WebGL support limits.
- Effects package docs covering APIs, non-goals, renderer boundaries, and core separation.

### Verification

- Full test suite.
- Docs production build.
- Workspace package dry-run.
- Focused effects, Canvas effects, WebGL pass-plan, examples, and docs checks.
- CDN pinned dry-run.

## v1.19.5 - Studio Import Export Phase

Raw2D v1.19.5 publishes the Studio import/export polish phase.

### Added

- Studio import validation messages for unsupported objects, invalid geometry, and missing asset references.
- Canvas code export that copies public `raw2d` app code without importing Studio internals.
- WebGL code export with explicit WebGL2 checks, texture placeholder warnings, and renderer diagnostics.
- Raw2D MCP scene JSON import with deterministic handling for valid, duplicate, and invalid object IDs.
- English and Hinglish docs for Studio import/export, validation, generated-code boundaries, and MCP import behavior.
- Browser and unit coverage for Studio generated code, MCP import, persistence wiring, and docs route coverage.

### Verification

- Full test suite.
- Docs production build.
- Browser Studio import/export workflow smoke tests.
- Workspace package dry-run.
- CDN pinned dry-run.

## v1.18.5 - Studio Transform Tools Phase

Raw2D v1.18.5 publishes the Studio transform tools phase.

### Added

- Studio Circle resize handles that update center and radius without storing negative radius.
- Studio Line endpoint handles for editing local start and end points.
- Studio Text2D resize behavior that scales `px` font size from estimated text bounds.
- Studio multi-select state, layer shift-select, group selection bounds, group move, and group delete workflows.
- Batch Studio commands so grouped transform/delete edits stay atomic for undo and redo.
- Browser regression coverage for resize handles crossing all four corners.
- English and Hinglish docs for transform tool behavior and multi-select movement.

### Verification

- Full test suite.
- Docs production build.
- Browser transform workflow smoke tests.
- Workspace package dry-run.
- CDN pinned dry-run.

## v1.17.6 - Studio Assets Phase

Raw2D v1.17.6 publishes the Studio assets phase.

### Added

- Studio image asset state for local imports, dimensions, mime metadata, and object references.
- Assets panel import, selection, preview, remove, and Sprite bind workflows.
- Runtime adapter support that turns asset-backed Studio Sprite objects into Raw2D `Sprite` and `Texture` instances.
- Scene save/load support for safe asset metadata, with diagnostics for missing Sprite assets and stale object references.
- English and Hinglish docs for Studio asset workflows, persistence limits, and Sprite asset binding.
- Browser smoke coverage for image import, Sprite binding, save metadata, and reload warnings.

### Verification

- Full test suite.
- Docs production build.
- Browser asset workflow smoke test.
- Workspace package dry-run.
- CDN pinned dry-run.

## v1.16.6 - Studio Command History Phase

Raw2D v1.16.6 publishes the Studio command history phase.

### Added

- Studio command model for create, delete, transform, material, text, visibility, and layer order edits.
- Undo and redo state management with toolbar buttons and Ctrl/Cmd keyboard shortcuts.
- Explicit command wiring for Studio create tools, keyboard movement, delete, canvas drag, resize, layer actions, and property edits.
- Studio command history documentation in English and Hinglish.
- Browser smoke coverage for create, move, resize, property edit, undo, and redo workflows.

### Verification

- Full test suite.
- Docs production build.
- Browser smoke suite.
- Workspace package dry-run.
- Consumer install smoke tests.
- CDN pinned dry-run.

## v1.15.7 - Resize Fix

Raw2D v1.15.7 publishes a focused resize behavior fix for `raw2d-interaction` and Raw2D Studio.

### Fixed

- Corner resize now keeps dimensions non-negative while allowing the dragged corner to cross the opposite corner.
- Studio Rect and Sprite resize now normalize bounds from a fixed edge instead of getting stuck at the minimum size.
- `raw2d-interaction` resize helpers now use the same fixed-edge axis model for all corner handles.

### Verification

- Full test suite.
- Docs production build.
- Workspace package dry-run.

## v1.10.8 - Release Pipeline Fix

Raw2D v1.10.8 stabilizes npm, GitHub Actions, and Cloudflare installs after the v1.10.7 publish run failed before npm publish.

### Changed

- Package versions are aligned at `1.10.8`.
- Vite is pinned to the stable `7.3.x` line for reliable CI and Cloudflare installs.
- CDN smoke docs now point to the `1.10.8` pinned package URLs.

### Fixed

- Removed the unreliable Vite 8/Rolldown install path that caused GitHub Actions and Cloudflare builds to fail during `npm ci`.
- Regenerated the lockfile so fresh CI installs do not depend on unavailable `@oxc-project/types@0.17.0` metadata.

### Verification

- Clean `npm ci`.
- Docs production build.
- TypeScript strict typecheck.

## v1.10.7 - Studio Planning Phase

Raw2D v1.10.7 publishes the Studio planning phase. This release defines the future visual editor scope, boundaries, scene JSON direction, tool model, panels, placeholder route, and implementation queue.

### Added

- Raw2D Studio scope and non-goals in English and Hinglish docs.
- Studio boundary docs that keep editor UI outside runtime packages.
- Studio scene JSON save/load design aligned with MCP-style scene documents.
- Studio tools and panels design for select, move, resize, shape, text, sprite, layers, properties, assets, and renderer stats.
- `/studio` MVP shell route as a UI-only placeholder.
- `STUDIO_TASKS.md` for the next implementation phase.

### Changed

- Package versions are aligned at `1.10.7`.
- CDN smoke docs now point to the `1.10.7` pinned package URLs.
- Docs navigation now includes Studio planning topics in the beginner/product flow.

### Verification

- TypeScript strict typecheck.
- Full unit and browser test suite.
- Docs production build.
- Workspace package dry-run.
- Consumer install smoke tests.
- Browser checks for Studio docs and `/studio` shell route.

## v1.9.9 - Examples Audit Phase

Raw2D v1.9.9 publishes the examples audit phase for stronger fresh-user examples, clearer package install paths, browser-verified demo pages, and release-ready showcase/benchmark polish.

### Added

- Polished examples for Canvas, WebGL, sprite atlas, interaction, camera controls, React, benchmark, and showcase routes.
- Copyable install commands on `/examples/` for umbrella, Canvas-focused, WebGL-focused, and React installs.
- Benchmark presets for Canvas reference, WebGL batch, and culling stress comparison.
- Showcase visitor context with install notes, live status, and focus-selection controls.
- Tests that keep examples, browser smoke routes, benchmark controls, and showcase UI aligned.

### Changed

- Package versions are aligned at `1.9.9`.
- CDN smoke docs now point to the `1.9.9` pinned package URLs.
- Examples README now documents copyable install paths for package users.

### Verification

- TypeScript strict typecheck.
- Full unit and browser test suite.
- Docs production build.
- Workspace package dry-run.
- Consumer install smoke tests.
- Browser checks for React, benchmark, showcase, and examples copy flow.

## v1.8.9 - Beginner Docs Phase

Raw2D v1.8.9 publishes the beginner docs phase for clearer onboarding, MCP guidance, Hinglish docs polish, docs pager flow, and stronger search behavior.

### Added

- MCP beginner docs that explain when `raw2d-mcp` should be installed separately from the runtime packages.
- Beginner path coverage tests for install, Canvas, Scene, Camera, shapes, texture/sprite, WebGL, interaction, MCP, and React docs.
- Group-aware docs next/previous navigation with stable topic metadata for browser checks.
- Search aliases for common misspellings such as `wevgl`, `sprit`, `camra`, `texure`, and `rezise`.

### Changed

- Package versions are aligned at `1.8.9`.
- Hinglish beginner docs are manually polished to avoid awkward mixed-language labels.
- CDN smoke docs now point to the `1.8.9` pinned package URLs.

### Verification

- TypeScript strict typecheck.
- Full unit and browser test suite.
- Workspace package dry-run.
- Consumer install smoke tests.
- Docs search and beginner path browser checks.

## v1.6.6 - React Preparation Phase

Raw2D v1.6.6 publishes the React preparation phase for lifecycle-safe scene objects, current adapter parity checks, and a clear future Fiber boundary.

### Added

- React Fiber boundary docs that define package scope and non-goals.
- Renderer API audit notes for future reconciliation.
- Object lifecycle helpers for attach, detach, dispose, and lifecycle state inspection.
- Reconciler model docs for future JSX object ownership.
- Current adapter versus future Fiber docs in English and Hinglish.
- React parity tests that keep the `raw2d-react` public component set aligned with the example app and docs.

### Changed

- Package versions are aligned at `1.6.6`.
- React planning now stays documented without changing the current low-level renderer API.

### Verification

- TypeScript strict typecheck.
- Full unit and browser test suite.
- Docs production build.
- Workspace package dry-run.
- Consumer install smoke tests.

## v1.5.10 - Publish Lockfile Fix

Raw2D v1.5.10 fixes the GitHub Actions install path for the MCP plugin hardening release.

### Fixed

- Regenerated the workspace lockfile from a clean install so `source-map-js` resolves to the real npm registry version.
- Keeps the v1.5.x MCP/plugin hardening package contents unchanged aside from version alignment.

### Verification

- npm 10 clean install.
- TypeScript strict typecheck.
- Full unit and browser test suite.
- Docs production build.
- Workspace package dry-run.
- Consumer install smoke tests.

## v1.5.9 - MCP Plugin Hardening Phase

Raw2D v1.5.9 publishes MCP and Codex plugin hardening for automation workflows, package boundaries, generated examples, and contributor audit commands.

### Added

- `raw2d-mcp` stdio server entry with deterministic method dispatch.
- MCP schema docs for public scene, validation, example, visual-check, and batch update tools.
- Batch MCP scene updates for multiple transform and material patches.
- Fresh install audit plugin command for pack and consumer smoke plans.
- Showcase scene generator command for larger Canvas/WebGL demos.
- MCP/plugin consumer guide in English and Hinglish.
- Package audit tests ensuring MCP stays core-only and plugin files do not ship in runtime packages.
- Updated Raw2D skills for post-release audits, generated examples, showcase demos, and package checks.

### Changed

- Package versions are aligned at `1.5.9`.
- MCP/plugin docs now explain the boundary between installable automation packages and repo-local contributor tooling.

### Verification

- TypeScript strict typecheck.
- Full unit and browser test suite.
- Docs production build.
- Workspace package dry-run.
- Consumer install smoke tests.

## v1.4.9 - Showcase Phase

Raw2D v1.4.9 publishes the real-world showcase phase for proving Canvas/WebGL parity, interaction, camera controls, and visible renderer diagnostics in one runnable demo.

### Added

- Showcase demo route at `/examples/showcase/` with many sprites, shapes, labels, and a shared scene.
- Canvas/WebGL renderer switch using the same `Scene` and `Camera2D`.
- Camera pan, zoom, reset, and minimap viewport hints.
- Interaction selection, drag, resize, and transform overlay.
- Live renderer stats with copyable reports.
- Atlas sorting, static batch, and culling toggles for visible performance experiments.
- Showcase docs in English and Hinglish explaining what Raw2D proves.
- Showcase-specific browser and visual contract tests.

### Changed

- Package versions are aligned at `1.4.9`.
- Browser showcase tests now use a dynamic safe port for stable repeated verification.

### Verification

- TypeScript strict typecheck.
- Full unit and browser test suite.
- Docs production build.
- Workspace package dry-run.
- Consumer install smoke tests.

## v1.3.10 - Docs Polish Phase

Raw2D v1.3.10 publishes the docs polish phase for better onboarding, search, navigation, copyable examples, and release-safe docs QA.

### Added

- Beginner learning path from install to Canvas, Scene, shapes, texture/sprite, WebGL, and examples.
- Stronger docs search ranking and keyboard navigation.
- Grouped docs navigation with English and Hinglish descriptions.
- Copy-friendly code blocks that normalize snippets toward package imports.
- Focused live examples with small-code and full-example modes.
- V1 install docs, renderer choice guide, glossary, and linked README coverage.
- Automated docs link audit for imported markdown files, `/doc#...` topics, `/readme#...` topics, examples, and relative markdown links.

### Changed

- Package versions are aligned at `1.3.10`.
- Hinglish docs labels and fallback text are cleaner and easier to read.

### Verification

- TypeScript strict typecheck.
- Full unit and browser test suite.
- Docs production build.
- Docs link audit.
- Workspace package dry-run.
- Consumer install smoke tests.

## v1.0.2 - Clean Publish Lockfile Fix

Older entries from v1.1.10 and earlier live in `docs/releases/ReleaseNotesArchive.md`.
