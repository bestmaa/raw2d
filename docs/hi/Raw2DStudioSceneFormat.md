# Raw2D Studio Scene Format

Studio ko ek stable JSON document save karna chahiye jo editor, MCP tools, examples, aur future import/export utilities read kar saken.

## Format Goal

Format readable, versioned, aur public Raw2D object model ke close hona chahiye.

Isme renderer internals save nahi honge, jaise GPU buffers, Canvas context state, batch cache keys, ya generated draw calls.

## Current Document Shape

Abhi `apps/studio` save file `StudioSceneState` ke close hai, taaki Save JSON aur Open JSON hidden editor data ke bina round-trip kar saken.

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

Save JSON `serializeStudioScene(scene)` use karta hai aur `<scene-name>.raw2d.json` download karta hai. Ye editable scene data hai, runnable code ya plugin nahi.

## Object Shape

Objects explicit `type` values aur public Raw2D-style fields use karenge.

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

Persistence me abhi chhah user-facing actions hain:

- Save JSON stable editable `.raw2d.json` scene data download karta hai.
- Open JSON valid `.raw2d.json` ya Raw2D MCP scene JSON read karta hai, schema validate karta hai, phir Studio scene state replace karta hai.
- Download TypeScript runnable public Raw2D code ko `<scene-name>.raw2d.ts` ke roop me download karta hai.
- Export PNG current canvas preview download karta hai.
- Copy Code clipboard me Canvas-only Raw2D snippet likhta hai jo public `raw2d` imports use karta hai, Studio internals nahi.
- Copy WebGL clipboard me WebGLRenderer2D snippet likhta hai, saath me WebGL2, Sprite texture, aur Text2D texture warnings explicit rakhta hai.

Invalid JSON, unsupported object types, aur invalid geometry Studio status bar me import errors ke roop me dikhte hain.
Missing asset references scene load karte hain, lekin explicit warnings dikhate hain taaki user IDs fix kar sake bina baaki scene data khoye.
Generated WebGL code `isWebGL2Available` check karta hai renderer banane se pehle aur render ke baad unsupported-object diagnostics log karta hai.

## 5-Minute Practical Workflow

Pehli baar `/studio` kholne par ye exact flow use karo:

1. **Text** click karo. Studio ek selected `Text2D` object banayega.
2. Visible text body se drag karke move karo. Status bar `Moved object` dikhayega aur Generated Raw2D code me `x` aur `y` badlenge.
3. Connected outline ke chaar corner handles me se kisi ek ko drag karke resize karo. Status `Resized object` hoga aur generated code ke `font` me pixel size badlega.
4. **Properties → Align** me Left, Center, ya Right choose karo. Generated code matching `align` aur vertically centered `origin` dono likhega, isliye glyph selection box ke middle me rahega.
5. Design dobara kholna ho to **Save JSON** use karo. Application code chahiye to **Download .ts** use karo.

Centered Studio text explicit public Raw2D code me aise aata hai:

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

Move aur resize jaanbujhkar alag hain. Body drag `font` nahi badalta; corner drag text content ya alignment ko silently change nahi karta.

Properties ke **Move** aur **Resize** switches bhi alag hain. Move Off karne par object selectable rehta hai lekin body drag block hota hai. Resize Off karne par handles hat jaate hain aur resize block hota hai. Downloaded TypeScript wahi choice explicit likhta hai:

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

Standalone `InteractionController` resize abhi axis-aligned Rect tak limited hai; Studio editor overlay Circle, Line, Sprite, aur Text2D ke liye apni resize strategies bhi deta hai.

### Downloaded TypeScript Chalao

Chhota Vite TypeScript app banao, Raw2D install karo, aur downloaded `.raw2d.ts` ka content `src/main.ts` me rakho:

```sh
npm create vite@latest my-raw2d-scene -- --template vanilla-ts
cd my-raw2d-scene
npm install
npm install raw2d
npm run dev
```

Generated code is canvas ko dhoondhta hai, isliye `index.html` me ye rakho:

```html
<canvas id="raw2d-canvas"></canvas>
<script type="module" src="/src/main.ts"></script>
```

Agar `Canvas element not found` aaye to canvas ID aur generated file ke top wale selector ko match karo. Sprite export local image bytes embed nahi karta, isliye visible 1×1 placeholder texture deta hai; use apne real image ya atlas loader se replace karo.

### Kya Verify Karna Hai

| Studio action | Status | Generated TypeScript change |
| --- | --- | --- |
| Object body drag | `Moved object` | `x`, `y` |
| Corner handle drag | `Resized object` | `width`/`height`, `radius`, endpoints, ya text `font` |
| Text Align badlo | `Property updated` | `align`, vertically centered `origin` |
| Move / Resize toggle karo | `Property updated` | `interaction.attach` ke `drag` / `resize` flags |
| Save JSON | `Downloaded editable scene JSON` | Editable `.raw2d.json` data download |
| Download .ts | `Downloaded runnable TypeScript` | Runnable `.raw2d.ts` app code download |

## MCP Import

Studio Raw2D MCP document shape accept karta hai:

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

MCP import valid object IDs ko as-is rakhta hai. Duplicate IDs deterministic numeric suffixes se repair hote hain, jaise `shape`, `shape-2`, aur `shape-3`.
Invalid ya missing IDs deterministic fallback IDs ban jaate hain, jaise `mcp-rect-1`.
Har repaired ID warning ke roop me report hota hai, taaki import inspectable rahe aur silently change na ho.

MCP Sprite objects ka `textureId` Studio `assetSlot` me map hota hai. MCP JSON local image bytes nahi rakhta, isliye missing texture assets explicit diagnostics ke saath load hote hain jab tak user image asset import ya bind nahi karta.

## Generated Code Boundary

Generated snippets app code hain, Studio project files nahi.
Ye snippets public `raw2d` APIs import karenge aur `apps/studio`, `StudioRenderAdapter`, panel state, ya editor commands import nahi karenge.

Canvas generated code full-fidelity rendering fallback path hai. Canvas aur WebGL exports dono optional `InteractionController` banate hain, har object ko explicit `select`, `drag`, aur `resize` flags ke saath attach karte hain, aur `onChange` se redraw karte hain. WebGL generated code renderer limits bhi explicit rakhta hai: WebGL2 support check, Sprite objects ke liye texture placeholders, aur render ke baad unsupported WebGL diagnostics.

Repository tests Canvas aur WebGL ke generated files ko public `raw2d` TypeScript API ke against compile karte hain. Is compile contract me Rect, Circle, Line, Text2D, Sprite, aur nested Group2D objects cover hote hain; sirf string snapshot ko usable export ka proof nahi maana jata.

## Assets

Image assets IDs use karte hain, taaki Sprite objects image bytes directly store na karein.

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

Sprites `assetSlot` ke through assets reference karte hain:

```json
{ "id": "sprite-1", "type": "sprite", "assetSlot": "asset-1" }
```

Studio sirf safe asset metadata save karta hai. Preview ke liye jo browser object URL use hota hai wo runtime-only hai aur `.raw2d.json` me nahi likha jata. Missing local image data ke saath scene reload hone par metadata visible rehna chahiye aur missing references warning deni chahiye.

## Save Rule

Sirf author-facing state save karo:

- scene objects
- camera
- assets
- document metadata
- per-object move aur resize interaction flags

Runtime-only data save nahi karna.

## Load Rule

Load flow pehle validate karta hai, phir runtime adapter ke through Raw2D objects create karta hai.
Raw2D MCP import pehle Studio state me convert hota hai, phir wahi runtime adapter Raw2D objects create karta hai.

Invalid objects useful object messages ke saath report hone chahiye, jaise `Invalid Studio rect geometry rect-1: width must be greater than 0`.
Unsupported object types rejected type aur object id batayenge, jaise `Unsupported Studio object type "mesh" for object bad-1`.

Missing Sprite asset references diagnostics ke roop me return hote hain, jaise `Sprite sprite-1 references missing asset asset-9`.
Duplicate ya invalid MCP IDs deterministic repair hote hain aur warnings ke roop me return hote hain.

## Compatibility

Pehla Studio format MCP scene JSON idea ke compatible rehna chahiye. Alag incompatible format invent nahi karna.

MCP minimal reh sakta hai, aur Studio `version`, `meta`, aur `assets` add kar sakta hai.
