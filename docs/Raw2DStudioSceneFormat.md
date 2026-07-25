# Raw2D Studio Scene Format

Studio should save a stable JSON document that can be read by the editor, MCP tools, examples, and future import/export utilities.

## Format Goal

The format should be readable, versioned, and close to the public Raw2D object model.

It should not store renderer internals such as GPU buffers, Canvas context state, batch cache keys, or generated draw calls.

## Current Document Shape

The current `apps/studio` save file is intentionally close to `StudioSceneState` so it can round-trip through Save JSON and Open JSON without hidden editor data.

```json
{
  "version": 1,
  "name": "Untitled Scene",
  "rendererMode": "canvas",
  "camera": {
    "x": 0,
    "y": 0,
    "zoom": 1
  },
  "assets": [],
  "objects": []
}
```

Save JSON uses `serializeStudioScene(scene)` and downloads `<scene-name>.raw2d.json`. This file is editable scene data, not runnable code and not a plugin.

## Object Shape

Objects should use explicit `type` values and public Raw2D-style fields.

```json
{
  "id": "rect-1",
  "type": "rect",
  "x": 100,
  "y": 80,
  "width": 140,
  "height": 90,
  "interaction": {
    "movable": true,
    "resizable": true
  },
  "origin": "center",
  "visible": true,
  "zIndex": 0,
  "material": {
    "fillColor": "#35c2ff",
    "strokeColor": "#f5f7fb",
    "lineWidth": 2,
    "opacity": 1
  }
}
```

## Save, Load, Export

Persistence currently has six user-facing actions:

- Save JSON downloads stable editable `.raw2d.json` scene data.
- Open JSON reads a valid `.raw2d.json` or Raw2D MCP scene JSON, validates the schema, then replaces Studio scene state.
- Download TypeScript downloads runnable public Raw2D code as `<scene-name>.raw2d.ts`.
- Export PNG downloads the current canvas preview.
- Copy Code writes a Canvas-only Raw2D snippet to the clipboard using public `raw2d` imports, not Studio internals.
- Copy WebGL writes a WebGLRenderer2D snippet with explicit WebGL2, Sprite texture, and Text2D texture warnings.

Invalid JSON, unsupported object types, and invalid geometry are reported in the Studio status bar as import errors.
Missing asset references load the scene with explicit warnings so the user can fix IDs without losing other scene data.
Generated WebGL code checks `isWebGL2Available` before constructing the renderer and logs unsupported-object diagnostics after render.

## 5-Minute Practical Workflow

Use this exact flow the first time you open `/studio`:

1. Click **Text**. Studio creates a selected `Text2D` object.
2. Drag from the visible text body to move it. The status bar says `Moved object`, and Generated Raw2D code changes `x` and `y`.
3. Drag one of the four connected corner handles to resize it. The status bar says `Resized object`, and generated code changes the pixel size inside `font`.
4. In **Properties → Align**, choose Left, Center, or Right. Generated code writes both `align` and a vertically centered `origin`, so the glyph stays in the middle of its selection box.
5. Click **Save JSON** when you want to reopen the design. Click **Download .ts** when you want code for an application.

For example, a centered Studio text object becomes explicit public Raw2D code:

```ts
const title = new Text2D({
  x: 320,
  y: 120,
  text: "Raw2D Text",
  font: "40px sans-serif",
  align: "center",
  origin: "center",
  material: new BasicMaterial({ fillColor: "#f8fafc" })
});
```

Move and resize are intentionally separate. Dragging the body never changes `font`; dragging a corner never silently changes the text content or alignment.

The **Move** and **Resize** switches in Properties are separate too. Turning Move off keeps the object selectable but blocks body dragging. Turning Resize off removes its handles and blocks resize. Downloaded TypeScript writes the same choice explicitly:

```ts
const interaction = new InteractionController({
  canvas,
  scene,
  camera,
  onChange: () => render()
});

interaction.attach(object1, {
  select: true,
  drag: false,
  resize: true
});
```

Standalone `InteractionController` resize is currently axis-aligned Rect-only; Studio's editor overlay also provides its own Circle, Line, Sprite, and Text2D resize strategies.

### Run The Downloaded TypeScript

Create a small Vite TypeScript app, install Raw2D, and replace `src/main.ts` with the downloaded `.raw2d.ts` content:

```sh
npm create vite@latest my-raw2d-scene -- --template vanilla-ts
cd my-raw2d-scene
npm install
npm install raw2d
npm run dev
```

The generated code looks for this canvas, so put it in `index.html`:

```html
<canvas id="raw2d-canvas"></canvas>
<script type="module" src="/src/main.ts"></script>
```

If the app reports `Canvas element not found`, the canvas ID and the selector at the top of the generated file do not match. Sprite exports use a visible 1×1 placeholder texture because local image bytes are not embedded; replace that placeholder with your real image or atlas loader.

### What To Verify

| Studio action | Status | Generated TypeScript change |
| --- | --- | --- |
| Drag object body | `Moved object` | `x`, `y` |
| Drag a corner handle | `Resized object` | `width`/`height`, `radius`, endpoints, or text `font` |
| Change Text Align | `Property updated` | `align`, vertically centered `origin` |
| Toggle Move / Resize | `Property updated` | `interaction.attach` `drag` / `resize` flags |
| Save JSON | `Downloaded editable scene JSON` | Downloads editable `.raw2d.json` data |
| Download .ts | `Downloaded runnable TypeScript` | Downloads runnable `.raw2d.ts` app code |

## MCP Import

Studio accepts the Raw2D MCP document shape:

```json
{
  "scene": {
    "objects": [
      { "id": "card", "type": "rect", "width": 120, "height": 80 }
    ]
  },
  "camera": { "x": 0, "y": 0, "zoom": 1 }
}
```

MCP import keeps valid object IDs as-is. Duplicate IDs are made deterministic with numeric suffixes such as `shape`, `shape-2`, and `shape-3`.
Invalid or missing IDs become deterministic fallback IDs such as `mcp-rect-1`.
Each repaired ID is reported as a warning so import is inspectable instead of silent.

MCP Sprite objects map `textureId` to Studio `assetSlot`. Since MCP JSON does not carry local image bytes, missing texture assets load as explicit diagnostics until the user imports or binds image assets.

## Generated Code Boundary

Generated snippets are app code, not Studio project files.
They must import public APIs from `raw2d` and must not import `apps/studio`, `StudioRenderAdapter`, panel state, or editor commands.

Canvas generated code is the full-fidelity rendering fallback path. Canvas and WebGL exports both create an optional `InteractionController`, attach each object with explicit `select`, `drag`, and `resize` flags, and redraw through `onChange`. WebGL generated code is also explicit about renderer limits: it checks WebGL2 support, includes texture placeholders for Sprite objects, and reports unsupported WebGL diagnostics after render.

Repository tests compile both Canvas and WebGL generated files against the public `raw2d` TypeScript API with Rect, Circle, Line, Text2D, Sprite, and nested Group2D objects. String snapshots alone are not treated as proof that an export is usable.

## Assets

Image assets use IDs so Sprite objects do not store image bytes directly.

```json
{
  "id": "asset-1",
  "type": "image",
  "name": "hero.png",
  "width": 320,
  "height": 180,
  "mimeType": "image/png",
  "objectIds": ["sprite-1"]
}
```

Sprites reference assets through `assetSlot`:

```json
{ "id": "sprite-1", "type": "sprite", "assetSlot": "asset-1" }
```

Studio saves safe asset metadata only. The browser object URL used for preview is runtime-only and is not written to `.raw2d.json`. Reloading a scene with missing local image data should keep the asset metadata visible and warn about missing references instead of silently inventing texture bytes.

## Save Rule

Save only author-facing state:

- scene objects
- camera
- assets
- document metadata
- per-object move and resize interaction flags

Do not save runtime-only data.

## Load Rule

Load validates first, then creates Raw2D objects through the runtime adapter.
Raw2D MCP import converts to Studio state first, then the same runtime adapter creates Raw2D objects.

Invalid objects should be reported with useful object messages such as `Invalid Studio rect geometry rect-1: width must be greater than 0`.
Unsupported object types should name the rejected type and object id, for example `Unsupported Studio object type "mesh" for object bad-1`.

Missing Sprite asset references are returned as diagnostics, for example `Sprite sprite-1 references missing asset asset-9`.
Duplicate or invalid MCP IDs are repaired deterministically and returned as warnings.

## Compatibility

The first Studio format should stay compatible with the MCP scene JSON idea instead of inventing a separate incompatible format.

MCP can stay minimal, while Studio can add `version`, `meta`, and `assets`.
