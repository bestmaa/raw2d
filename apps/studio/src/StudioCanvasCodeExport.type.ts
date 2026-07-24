import type { StudioSceneState } from "./StudioSceneState.type";
import type { StudioGeneratedInteractionSettings } from "./StudioGeneratedInteractions.type";

export interface StudioCanvasCodeExportOptions {
  readonly scene: StudioSceneState;
  readonly interactions?: StudioGeneratedInteractionSettings;
  readonly canvasSelector?: string;
  readonly width?: number;
  readonly height?: number;
  readonly backgroundColor?: string;
}

export interface CopyStudioCanvasCodeOptions extends StudioCanvasCodeExportOptions {
  readonly clipboard?: Pick<Clipboard, "writeText">;
}
