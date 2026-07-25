# Raw2D Studio

Raw2D Studio is the working visual editor for creating, inspecting, saving, and exporting Raw2D scenes. It lives in `apps/studio` so runtime packages stay small and modular.

## Why It Is Separate

The editor can import Raw2D packages, but Raw2D packages must not import editor code.

```text
apps/studio -> raw2d packages
raw2d packages -> no Studio imports
```

## Run Locally

```bash
npm --prefix apps/studio run dev
```

Open the printed `/studio/` URL. Use the left rail to create objects, the canvas to select and transform them, the Inspector for exact values, and the live code dock for public Raw2D TypeScript.

## Build

```bash
npm --prefix apps/studio run build
```

The build output goes to `dist-studio`, which is ignored by git.

## Current Scope

- Working Canvas and WebGL preview paths through Raw2D renderers.
- Rect, Circle, Line, Text2D, and Sprite placeholder creation.
- Single and multi-selection, body drag movement, connected resize handles, keyboard editing, grouping, and arrangement.
- Vertically centered Text2D selection bounds with Left, Center, and Right alignment.
- Layers, live Properties, Assets, Navigator, and Renderer Stats panels.
- Save/Open editable `.raw2d.json`, download compile-verified `.raw2d.ts`, copy Canvas/WebGL code, and export PNG.

## First Practical Flow

1. Create a Text object.
2. Drag its body to change `x` and `y`.
3. Drag a corner to change its font size.
4. Choose Left, Center, or Right in Properties.
5. Save JSON to reopen the design, or Download `.ts` to continue in application code.

Open `/doc#recipe-studio-code` for the complete beginner workflow.
