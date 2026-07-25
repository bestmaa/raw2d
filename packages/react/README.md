# raw2d-react

Declarative React component bridge for Raw2D.

This package lets React apps mount a Raw2D canvas and describe basic Raw2D scene objects with React components. It stays separate from the runtime packages so `raw2d-core`, `raw2d-canvas`, and `raw2d-webgl` do not depend on React.

```bash
npm install raw2d raw2d-react react react-dom
```

## Basic Usage

```tsx
import { Raw2DCanvas, RawCircle, RawLine, RawRect, RawText2D } from "raw2d-react";

export function App() {
  return (
    <Raw2DCanvas renderer="canvas" width={800} height={480} backgroundColor="#10141c">
      <RawRect x={80} y={80} width={160} height={96} fillColor="#35c2ff" />
      <RawCircle x={320} y={128} radius={48} fillColor="#f45b69" />
      <RawLine x={80} y={240} endX={260} endY={0} strokeColor="#f5f7fb" lineWidth={4} />
      <RawText2D x={80} y={320} text="Raw2D React" font="32px sans-serif" fillColor="#f5f7fb" />
    </Raw2DCanvas>
  );
}
```

## Current Status

- stable declarative bridge built on public Raw2D APIs
- `<Raw2DCanvas>` component
- `RawRect`, `RawCircle`, `RawLine`, `RawSprite`, and `RawText2D`
- explicit Canvas/WebGL renderer selection
- Canvas fallback when WebGL2 is unavailable
- `onReady` reports the renderer actually in use
- external `scene` and `camera` injection for advanced ownership
- object removal and renderer disposal on React unmount
- no renderer API changes
- no React dependency inside Raw2D runtime packages

## Renderer Choice

```tsx
<Raw2DCanvas
  renderer="webgl"
  fallbackToCanvas
  onReady={({ rendererKind }) => console.log(`Using ${rendererKind}`)}
>
  <RawRect x={80} y={80} width={160} height={96} fillColor="#35c2ff" />
</Raw2DCanvas>
```

Start with Canvas for editor tools and smaller scenes. Request WebGL2 when batching or texture pressure matters. Keep `fallbackToCanvas` enabled when a Canvas result is better than a hard failure.

## Responsive Canvas

Keep `width` and `height` as the logical scene size, then use the React `style` prop for the displayed size. Raw2D reapplies these dimensions after renderer setup, so Canvas and WebGL keep the same aspect ratio.

```tsx
<Raw2DCanvas
  renderer="canvas"
  width={800}
  height={480}
  style={{ width: "100%", height: "auto" }}
>
  <RawRect x={80} y={80} width={160} height={96} fillColor="#35c2ff" />
</Raw2DCanvas>
```

## Which React Package?

- Use `raw2d-react` for normal React components and the shortest production path.
- Use `raw2d-react-fiber` only for low-level host instances, explicit texture ownership, or interaction-bridge control.
- `raw2d-react-fiber` does not currently mount JSX through `react-reconciler`.

## Current Limits

- Asset loading stays explicit; create a `Texture` before passing it to `RawSprite`.
- Interaction helpers remain separate from component props.
- Suspense-driven loading is not part of the current public bridge.
