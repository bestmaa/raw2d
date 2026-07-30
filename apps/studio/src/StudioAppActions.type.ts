import type { StudioRendererMode } from "./StudioRenderer.type";
import type { StudioSceneState } from "./StudioSceneState.type";
import type { StudioAction } from "./StudioActions.type";
import type { StudioArrangementAction } from "./StudioArrangement.type";
import type { StudioNavigationAction } from "./StudioNavigation.type";
import type { StudioGeneratedInteractionSettings } from "./StudioGeneratedInteractions.type";
import type { StudioCodeDockMode } from "./StudioCodeDock.type";

export interface StudioAppActionBindingOptions {
  readonly root: HTMLElement;
  readonly getScene: () => StudioSceneState;
  readonly getSelectedObjectId: () => string | undefined;
  readonly getGeneratedInteractions: () => StudioGeneratedInteractionSettings;
  readonly setScene: (scene: StudioSceneState) => void;
  readonly setRendererMode: (mode: StudioRendererMode) => void;
  readonly setSelectedObjectId: (selectedObjectId: string | undefined) => void;
  readonly setSelectedAssetId: (selectedAssetId: string | undefined) => void;
  readonly setCodeDockMode: (mode: StudioCodeDockMode) => void;
  readonly setStatusMessage: (message: string) => void;
  readonly resetHistory: () => void;
  readonly onUndo: () => void;
  readonly onRedo: () => void;
  readonly onGroup: () => void;
  readonly onUngroup: () => void;
  readonly onArrange: (action: StudioArrangementAction) => void;
  readonly onNavigate: (action: StudioNavigationAction) => void;
  readonly onCopySelection: () => void;
  readonly onPasteSelection: () => void;
  readonly onCreateObject: (action: StudioAction) => void;
  readonly mount: () => void;
}
