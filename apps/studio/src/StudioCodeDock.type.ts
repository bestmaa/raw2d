import type { StudioGeneratedInteractionSettings } from "./StudioGeneratedInteractions.type";
import type { StudioSceneState } from "./StudioSceneState.type";

export type StudioCodeDockMode = "scene" | "selection";

export interface StudioCodeDockOptions {
  readonly code: string;
  readonly mode: StudioCodeDockMode;
  readonly selectionAvailable: boolean;
}

export interface StudioCodeDockModelOptions {
  readonly scene: StudioSceneState;
  readonly selectedObjectId?: string;
  readonly interactions: StudioGeneratedInteractionSettings;
  readonly preferredMode: StudioCodeDockMode;
}
