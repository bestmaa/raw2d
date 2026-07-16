# Raw2D Task Queue 6

Status: completed.

This queue starts after `TASK5.md` T318 and the published `v1.25.5` release. Focus: turn the mature engine into one cohesive product with practical docs, a production Studio, richer visual authoring, and verified fixed-version releases.

## Product Rules

- Raw2D stays low-level, modular, transparent, and distinct from PixiJS and Phaser.
- Canvas remains the complete reference renderer; WebGL remains an explicit batch-first renderer.
- Studio consumes public Raw2D APIs and never leaks editor code into runtime packages.
- React helpers stay outside core renderer packages.
- Every visible workflow needs a practical example and browser verification.
- Keep strict TypeScript, isolated `*.type.ts` files, no `any`, and files below 250 lines.
- Bump every published Raw2D package to the same version for each published release.

## Phase 36: Product Integration And Documentation Experience

- T319 | Version: v1.26.0 | Status: completed | Goal: Replace the obsolete public `/studio` placeholder with the real Raw2D Studio app while keeping the standalone Studio build working. | Verify: root docs build, Studio build, route browser smoke. | Commit: `Integrate Raw2D Studio`
- T320 | Version: v1.26.0 | Status: completed | Goal: Redesign docs navigation, visual hierarchy, practical code presentation, and beginner paths. | Verify: docs tests, desktop/mobile browser QA, accessibility and overflow checks. | Commit: `Redesign Raw2D docs`
- T321 | Version: v1.26.0 | Status: completed | Goal: Redesign Studio into a compact professional workspace with grouped commands, responsive panels, and clear editing state. | Verify: Studio unit/browser tests and Chrome workflow. | Commit: `Redesign Raw2D Studio`
- T322 | Version: v1.26.0 | Status: completed | Goal: Add a visible live generated-code dock that updates with every Studio scene edit and copies public Raw2D code. | Verify: generated-code unit and browser tests. | Commit: `Add Studio live code dock`
- T323 | Version: v1.26.0 | Status: completed | Goal: Add practical React, React Fiber, Canvas, WebGL, interaction, sprite, text, effects, and Studio learning recipes. | Verify: snippet compile tests and browser route checks. | Commit: `Add practical Raw2D recipes`
- T324 | Version: v1.26.0 | Status: completed | Goal: Publish and verify the integrated product release. | Verify: full quality gate, CI, npm fixed-version matrix, CDN, public docs, examples, and Studio routes. | Commit: `Release integrated Raw2D product`

## Later Phases

- Expand Studio primitives to Ellipse, Arc, Polyline, Polygon, and ShapePath with explicit geometry editors.
- Add guides, rulers, snapping configuration, reusable symbols, effect controls, and atlas workflows.
- Add an optional animation/timeline package only after the static authoring model is stable.
- Keep photo pixel-editing outside the core engine; add it only as an optional Studio tool backed by explicit Canvas data APIs.
