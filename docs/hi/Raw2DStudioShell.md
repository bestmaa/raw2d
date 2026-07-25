# Raw2D Studio

Raw2D Studio working visual editor hai jisse Raw2D scenes create, inspect, save, aur export kiye ja sakte hain. Ye `apps/studio` me alag rehta hai taaki runtime packages small aur modular rahen.

## Alag Kyun Hai

Studio Raw2D packages use kar sakta hai, lekin Raw2D packages Studio UI import nahi karenge.

```text
apps/studio -> raw2d packages
raw2d packages -> Studio import nahi
```

## Local Run

```bash
npm --prefix apps/studio run dev
```

Jo `/studio/` URL print ho, use browser me open karein. Left rail se objects create karein, canvas par select/transform karein, Inspector me exact values edit karein, aur live code dock me public Raw2D TypeScript dekhein.

## Build

```bash
npm --prefix apps/studio run build
```

Build output `dist-studio` me jata hai. Ye git me commit nahi hota.

## Abhi Ka Scope

- Raw2D renderers ke through working Canvas aur WebGL preview paths.
- Rect, Circle, Line, Text2D, aur Sprite placeholder creation.
- Single/multi selection, body drag movement, connected resize handles, keyboard editing, grouping, aur arrangement.
- Vertically centered Text2D bounds aur Left, Center, Right alignment.
- Layers, live Properties, Assets, Navigator, aur Renderer Stats panels.
- Editable `.raw2d.json` Save/Open, compile-verified `.raw2d.ts` download, Canvas/WebGL code copy, aur PNG export.

## Pehla Practical Flow

1. Text object create karo.
2. Body drag karke `x` aur `y` badlo.
3. Corner drag karke font size badlo.
4. Properties me Left, Center, ya Right choose karo.
5. Design dobara kholne ke liye JSON save karo, ya app code ke liye `.ts` download karo.

Complete beginner workflow ke liye `/doc#recipe-studio-code` kholo.
