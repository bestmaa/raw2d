import type { StudioArrangementAction } from "./StudioArrangement.type";
import type { StudioNavigationAction } from "./StudioNavigation.type";

export type StudioAction =
  | "new-scene"
  | "sample-scene"
  | "undo"
  | "redo"
  | "save-scene"
  | "load-scene"
  | "export-png"
  | "copy-selection"
  | "paste-selection"
  | "show-full-code"
  | "show-selected-code"
  | "copy-selected-code"
  | "copy-canvas-code"
  | "download-canvas-code"
  | "copy-webgl-code"
  | "group"
  | "ungroup"
  | StudioArrangementAction
  | StudioNavigationAction
  | "rect"
  | "circle"
  | "line"
  | "text"
  | "sprite";

export interface StudioActionBindingOptions {
  readonly root: HTMLElement;
  readonly onAction: (action: StudioAction) => void;
}
