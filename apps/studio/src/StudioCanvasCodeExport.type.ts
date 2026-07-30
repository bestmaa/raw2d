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

export interface StudioSelectedObjectCodeOptions {
  readonly scene: StudioSceneState;
  readonly selectedObjectId: string;
}

export interface CopyStudioSelectedObjectCodeOptions extends StudioSelectedObjectCodeOptions {
  readonly clipboard?: Pick<Clipboard, "writeText">;
}

export interface DownloadStudioCanvasCodeOptions extends StudioCanvasCodeExportOptions {
  readonly documentRef?: Document;
  readonly urlRef?: Pick<typeof URL, "createObjectURL" | "revokeObjectURL">;
}
