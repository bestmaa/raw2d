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
const commandActions: readonly StudioAction[] = [
  "new-scene",
  "sample-scene",
  "undo",
  "redo",
  "save-scene",
  "load-scene",
  "export-png",
  "copy-selection",
  "paste-selection",
  "show-full-code",
  "show-selected-code",
  "copy-selected-code",
  "copy-canvas-code",
  "download-canvas-code",
  "copy-webgl-code",
  "group",
  "ungroup",
  "duplicate",
  "align-left",
  "align-center",
  "align-right",
  "align-top",
  "align-middle",
  "align-bottom",
  "distribute-horizontal",
  "distribute-vertical",
  "snap-grid",
  "zoom-selection",
  "fit-scene"
];

export function bindStudioActions(options: StudioActionBindingOptions): void {
  for (const action of commandActions) {
    const buttons = options.root.querySelectorAll<HTMLButtonElement>(`[data-action="${action}"]`);
    for (const button of buttons) {
      button.addEventListener("click", () => {
        options.onAction(action);
      });
    }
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
    case "show-full-code":
    case "show-selected-code":
    case "copy-selected-code":
    case "copy-canvas-code":
    case "download-canvas-code":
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
