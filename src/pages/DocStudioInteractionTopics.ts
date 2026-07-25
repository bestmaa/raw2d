import type { DocTopic } from "./DocPage.type";

export const studioInteractionTopics: readonly DocTopic[] = [
  {
    id: "studio-interaction",
    label: "Studio Interaction",
    title: "Raw2D Studio Interaction",
    description: "Selection, drag, resize, advanced editing, keyboard accessibility, undo, redo, and stats behavior in the current Studio app.",
    sections: [
      {
        title: "Current Controls",
        body: "Studio supports selection, shift-select multi-selection, drag movement, Rect/Sprite resize handles, keyboard nudging, delete, escape clear, copy, and paste. Input becomes explicit scene-state updates.",
        code: `click object -> select
shift-click -> toggle multi-selection
drag selected -> update x/y
corner handle -> resize Rect/Sprite
Arrow keys -> nudge
Escape -> clear selection
Delete -> remove selected
Ctrl/Cmd+C -> copy selection
Ctrl/Cmd+V -> paste selection`
      },
      {
        title: "State Flow",
        body: "Interaction code updates StudioSceneState first, then the runtime adapter creates Raw2D objects for Canvas or WebGL rendering. The canvas preview is not the source of truth.",
        code: `input -> Studio command -> StudioSceneState -> runtime adapter -> renderer`
      },
      {
        title: "Undo Redo",
        body: "Create, delete, drag, resize, keyboard movement, layer visibility, layer order, grouping, arrangement, paste, and transform, material, or text property edits are recorded in Studio history.",
        code: `Ctrl/Cmd+Z -> undoStudioHistory
Ctrl/Cmd+Shift+Z -> redoStudioHistory
Ctrl+Y -> redoStudioHistory`
      },
      {
        title: "Advanced Editing",
        body: "Group and Ungroup preserve visible hierarchy and child world positions. Duplicate remaps ids and Sprite asset references. Align, distribute, and snap use selection bounds and transform batch commands.",
        code: `Group -> replace-objects
Ungroup -> replace-objects
Duplicate -> replace-objects
Align Left -> update-transform batch
Distribute H -> update-transform batch
Snap -> update-transform batch`
      },
      {
        title: "Navigation And Clipboard",
        body: "Zoom Selection and Fit Scene update camera state without rewriting objects. The minimap displays object bounds and viewport bounds. Copy and Paste use a versioned raw2d-studio-clipboard JSON payload with validation and id remapping.",
        code: `zoomStudioCameraToSelection
fitStudioCameraToScene
createStudioMinimapModel
raw2d-studio-clipboard`
      },
      {
        title: "Keyboard",
        body: "Arrow keys move by one unit, Shift+Arrow moves by ten units, Escape clears selection, Delete or Backspace removes the selected object, and Ctrl/Cmd+C or Ctrl/Cmd+V copy and paste valid Studio selections.",
        code: `ArrowRight -> x + 1
Shift+ArrowRight -> x + 10
Escape -> selectedObjectId = undefined
Ctrl/Cmd+C -> copy selection
Ctrl/Cmd+V -> paste selection`
      },
      {
        title: "Keyboard Accessibility",
        body: "Toolbar actions stay as buttons so Tab, Shift+Tab, and Enter can reach and activate them. Property inputs keep text editing safe, and editor shortcuts should not steal normal typing from focused fields.",
        code: `Tab -> next toolbar or panel control
Shift+Tab -> previous control
Enter -> activate focused button
focused input -> keep typing local`
      },
      {
        title: "Panel Commands",
        body: "Layers and Properties mutate editor state through focused helpers. Stats reads renderer diagnostics after rendering and remains read-only.",
        code: `applyStudioLayerAction
applyStudioPropertyEdit
createStudioStatsPanel`
      },
      {
        title: "Command History",
        body: "Studio command history stores reversible commands and stays separate from Canvas and WebGL renderers.",
        code: `applyStudioHistoryCommand
undoStudioHistory
redoStudioHistory`
      }
    ]
  },
  {
    id: "studio-shell",
    label: "Studio Overview",
    title: "Raw2D Studio Overview",
    description: "The working visual editor for creating, editing, saving, and exporting explicit Raw2D scenes.",
    sections: [
      {
        title: "Open The Editor",
        body: "Open /studio to use the real editor. The left rail creates objects, the center canvas selects and transforms them, the Inspector edits exact values, and the code dock shows public Raw2D TypeScript live.",
        code: `/studio
/doc#recipe-studio-code`
      },
      {
        title: "Create And Transform",
        body: "Create Rect, Circle, Line, Text2D, or Sprite objects. Drag an object body to move it; drag connected corner handles to resize it. Text stays vertically centered inside its selection box and supports Left, Center, and Right alignment.",
        code: `body drag -> x, y
corner drag -> geometry or text font size
Text Align -> left | center | right`
      },
      {
        title: "Project Data Or App Code",
        body: "Save JSON downloads editable .raw2d.json project data that Open JSON can restore. Download .ts creates runnable app code using public raw2d imports. The JSON file is not a plugin, and generated code does not import Studio internals.",
        code: `Save JSON -> editable scene.raw2d.json
Open JSON -> restore the design
Download .ts -> runnable scene.raw2d.ts
import { Canvas, Scene, Text2D } from "raw2d";`
      },
      {
        title: "Architecture Boundary",
        body: "Studio composes Raw2D packages from apps/studio. Core, Canvas, WebGL, interaction, sprite, and text packages never import editor UI state, so the library remains modular and installable without Studio.",
        code: `apps/studio -> raw2d packages
raw2d packages -X-> apps/studio`
      },
      {
        title: "Verified Workflow",
        body: "Strict TypeScript, Studio regression tests, generated-code compilation, and Chrome QA cover selection, move, resize, text alignment, live properties, JSON persistence, and TypeScript export.",
        code: `npm run typecheck
node --test tests/studio/*.test.mjs
Canvas + WebGL generated code -> TypeScript compiler
Chrome -> visual and console QA`
      }
    ]
  }
];
