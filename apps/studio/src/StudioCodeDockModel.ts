import { createStudioCanvasCode, createStudioSelectedObjectCode } from "./StudioCanvasCodeExport";
import type { StudioCodeDockModelOptions, StudioCodeDockOptions } from "./StudioCodeDock.type";

export function createStudioCodeDockModel(options: StudioCodeDockModelOptions): StudioCodeDockOptions {
  const selectedCode = options.selectedObjectId
    ? createStudioSelectedObjectCode({ scene: options.scene, selectedObjectId: options.selectedObjectId })
    : undefined;

  if (options.preferredMode === "selection" && selectedCode) {
    return { code: selectedCode, mode: "selection", selectionAvailable: true };
  }

  return {
    code: createStudioCanvasCode({ scene: options.scene, interactions: options.interactions }),
    mode: "scene",
    selectionAvailable: selectedCode !== undefined
  };
}
