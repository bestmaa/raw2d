import type { StudioAction, StudioActionBindingOptions } from "./StudioActions.type";
import {
  addStudioCircleObject,
  addStudioLineObject,
  addStudioRectObject,
  addStudioSpriteObject,
  addStudioTextObject
} from "./StudioObjectFactory";
import type { StudioSceneState } from "./StudioSceneState.type";

const toolActions: readonly StudioAction[] = ["rect", "circle", "line", "text", "sprite"];
const arrangementActions: readonly StudioAction[] = [
  "duplicate",
  "align-left",
  "align-center",
  "align-right",
  "align-top",
  "align-middle",
  "align-bottom",
  "distribute-horizontal",
  "distribute-vertical",
  "snap-grid"
];
const navigationActions: readonly StudioAction[] = ["zoom-selection", "fit-scene"];

export function bindStudioActions(options: StudioActionBindingOptions): void {
  const newButton = options.root.querySelector<HTMLButtonElement>('[data-action="new-scene"]');
  const sampleButton = options.root.querySelector<HTMLButtonElement>('[data-action="sample-scene"]');
  const undoButton = options.root.querySelector<HTMLButtonElement>('[data-action="undo"]');
  const redoButton = options.root.querySelector<HTMLButtonElement>('[data-action="redo"]');
  const saveButton = options.root.querySelector<HTMLButtonElement>('[data-action="save-scene"]');
  const loadButton = options.root.querySelector<HTMLButtonElement>('[data-action="load-scene"]');
  const exportButton = options.root.querySelector<HTMLButtonElement>('[data-action="export-png"]');
  const copySelectionButton = options.root.querySelector<HTMLButtonElement>('[data-action="copy-selection"]');
  const pasteSelectionButton = options.root.querySelector<HTMLButtonElement>('[data-action="paste-selection"]');
  const copyCanvasButtons = options.root.querySelectorAll<HTMLButtonElement>('[data-action="copy-canvas-code"]');
  const copyWebGLButton = options.root.querySelector<HTMLButtonElement>('[data-action="copy-webgl-code"]');
  const groupButton = options.root.querySelector<HTMLButtonElement>('[data-action="group"]');
  const ungroupButton = options.root.querySelector<HTMLButtonElement>('[data-action="ungroup"]');

  newButton?.addEventListener("click", () => {
    options.onAction("new-scene");
  });

  sampleButton?.addEventListener("click", () => {
    options.onAction("sample-scene");
  });

  undoButton?.addEventListener("click", () => {
    options.onAction("undo");
  });

  redoButton?.addEventListener("click", () => {
    options.onAction("redo");
  });

  saveButton?.addEventListener("click", () => {
    options.onAction("save-scene");
  });

  loadButton?.addEventListener("click", () => {
    options.onAction("load-scene");
  });

  exportButton?.addEventListener("click", () => {
    options.onAction("export-png");
  });

  copySelectionButton?.addEventListener("click", () => {
    options.onAction("copy-selection");
  });

  pasteSelectionButton?.addEventListener("click", () => {
    options.onAction("paste-selection");
  });

  for (const copyCanvasButton of copyCanvasButtons) {
    copyCanvasButton.addEventListener("click", () => {
      options.onAction("copy-canvas-code");
    });
  }

  copyWebGLButton?.addEventListener("click", () => {
    options.onAction("copy-webgl-code");
  });

  groupButton?.addEventListener("click", () => {
    options.onAction("group");
  });

  ungroupButton?.addEventListener("click", () => {
    options.onAction("ungroup");
  });

  for (const action of arrangementActions) {
    const button = options.root.querySelector<HTMLButtonElement>(`[data-action="${action}"]`);
    button?.addEventListener("click", () => {
      options.onAction(action);
    });
  }

  for (const action of navigationActions) {
    const button = options.root.querySelector<HTMLButtonElement>(`[data-action="${action}"]`);
    button?.addEventListener("click", () => {
      options.onAction(action);
    });
  }

  for (const action of toolActions) {
    const button = options.root.querySelector<HTMLButtonElement>(`[data-tool="${action}"]`);
    button?.addEventListener("click", () => {
      options.onAction(action);
    });
  }
}

export function createStudioActionObject(scene: StudioSceneState, action: StudioAction): StudioSceneState {
  switch (action) {
    case "rect":
      return addStudioRectObject({ scene });
    case "circle":
      return addStudioCircleObject({ scene });
    case "line":
      return addStudioLineObject({ scene });
    case "text":
      return addStudioTextObject({ scene });
    case "sprite":
      return addStudioSpriteObject({ scene });
    case "new-scene":
    case "sample-scene":
    case "undo":
    case "redo":
    case "save-scene":
    case "load-scene":
    case "export-png":
    case "copy-selection":
    case "paste-selection":
    case "copy-canvas-code":
    case "copy-webgl-code":
    case "group":
    case "ungroup":
    case "duplicate":
    case "align-left":
    case "align-center":
    case "align-right":
    case "align-top":
    case "align-middle":
    case "align-bottom":
    case "distribute-horizontal":
    case "distribute-vertical":
    case "snap-grid":
    case "zoom-selection":
    case "fit-scene":
      return scene;
  }
}
