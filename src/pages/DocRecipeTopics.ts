import type { DocTopic } from "./DocPage.type";

export const recipeTopics: readonly DocTopic[] = [
  {
    id: "recipe-poster",
    label: "Build A Poster",
    title: "Build A 2D Poster",
    description: "A complete Canvas-first composition with background, card, circle, and text.",
    sections: [
      { title: "Install And Add Canvas", body: "Create one Vite TypeScript app and give Raw2D a canvas element.", code: `npm install raw2d

<canvas id="raw2d-canvas"></canvas>` },
      { title: "Compose The Scene", body: "Objects only describe data. The Canvas renderer owns drawing and keeps the result easy to inspect.", code: `import { BasicMaterial, Camera2D, Canvas, Circle, Rect, Scene, Text2D } from "raw2d";

const canvas = document.querySelector<HTMLCanvasElement>("#raw2d-canvas");
if (!canvas) throw new Error("Canvas element not found.");

const renderer = new Canvas({ canvas, width: 900, height: 560, backgroundColor: "#0b1020" });
const scene = new Scene();
const camera = new Camera2D();

scene.add(new Rect({ x: 64, y: 58, width: 772, height: 444,
  material: new BasicMaterial({ fillColor: "#151d35", strokeColor: "#5363ff", lineWidth: 2 }) }));
scene.add(new Circle({ x: 710, y: 160, radius: 76,
  material: new BasicMaterial({ fillColor: "#745cff" }) }));
scene.add(new Text2D({ x: 110, y: 180, text: "Build the scene. Own the pipeline.", font: "700 42px Inter",
  material: new BasicMaterial({ fillColor: "#f7f8ff" }) }));

renderer.render(scene, camera);` }
    ]
  },
  {
    id: "recipe-interaction",
    label: "Make Shapes Interactive",
    title: "Make Shapes Interactive",
    description: "Add explicit selection, drag, and resize helpers without coupling input to the renderer.",
    sections: [
      { title: "Create Selection State", body: "Selection stays separate from the scene so tools and renderers remain replaceable.", code: `import { InteractionController, SelectionManager } from "raw2d";

const selection = new SelectionManager();
const interaction = new InteractionController({
  canvas,
  scene,
  camera,
  selection,
  onChange: () => renderer.render(scene, camera)
});` },
      { title: "Enable Only What You Need", body: "Every helper is opt-in. Start with selection and drag, then add resize when the UI needs it.", code: `interaction.enableSelection();
interaction.enableDrag();
interaction.enableResize();

renderer.render(scene, camera);` }
    ]
  },
  {
    id: "recipe-react-scene",
    label: "React Scene",
    title: "Build A Raw2D React Scene",
    description: "Use component wrappers for the easiest React path while runtime packages stay React-free.",
    sections: [
      { title: "Install The React Bridge", body: "Use raw2d-react when React should describe a straightforward scene with familiar components.", code: `npm install raw2d raw2d-react react react-dom` },
      { title: "Render Components", body: "Changing React props updates the Raw2D scene while the renderer remains explicit.", code: `import { useState } from "react";
import { Raw2DCanvas, RawCircle, RawRect, RawText2D } from "raw2d-react";

export function StatusCard(): JSX.Element {
  const [active, setActive] = useState(true);
  return (
    <button type="button" onClick={() => setActive((value) => !value)}>
      <Raw2DCanvas renderer="canvas" width={640} height={360} backgroundColor="#0b1020">
        <RawRect x={56} y={52} width={528} height={256} fillColor="#151d35" />
        <RawCircle x={118} y={116} radius={28} fillColor={active ? "#42d392" : "#64748b"} />
        <RawText2D x={166} y={104} text={active ? "System online" : "System paused"}
          font="700 30px Inter" fillColor="#f8fafc" />
      </Raw2DCanvas>
    </button>
  );
}` }
    ]
  },
  {
    id: "recipe-studio-code",
    label: "Studio To Code",
    title: "Design In Studio, Continue In Code",
    description: "Create visually, inspect scene structure, and export public Raw2D code without editor dependencies.",
    sections: [
      { title: "Open The Real Editor", body: "The public Studio route now runs the same tested editor app used during local development.", code: `/studio` },
      { title: "Build And Inspect", body: "Add shapes or a sample scene, move and resize them with separate gestures, edit properties, group layers, and switch Canvas/WebGL diagnostics.", code: `1. Add Rectangle, Circle, Line, Text, or Image
2. Move from the object body; resize only from corner handles
3. Edit exact values and Text Align in Properties
4. Watch Generated Raw2D code update live with x, y, font, and align` },
      { title: "Export Public Code", body: "Save JSON keeps the editable scene document; it is not a plugin. Download .ts and Copy code generate app code that imports only public raw2d APIs, so Studio internals never leak into what you ship.", code: `Save JSON -> editable .raw2d.json scene data
Download .ts -> runnable Raw2D TypeScript
Copy code -> paste into your TypeScript app
Export -> Copy WebGL code when batch rendering is required
Keep the JSON beside the app when you want to reopen the design` }
    ]
  }
];
