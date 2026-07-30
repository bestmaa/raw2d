import { createStudioCanvasCode, createStudioSelectedObjectCode } from "./StudioCanvasCodeExport";
import type { StudioCodeDockModelOptions, StudioCodeDockOptions } from "./StudioCodeDock.type";

export function createStudioCodeDockModel(options: StudioCodeDockModelOptions): StudioCodeDockOptions {
  const selectedCode = options.selectedObjectId
    ? createStudioSelectedObjectCode({ scene: options.scene, selectedObjectId: options.selectedObjectId })
    : undefined;

  if (selectedCode) {
    return { code: selectedCode, mode: "selection" };
  }

  return {
    code: createStudioCanvasCode({ scene: options.scene, interactions: options.interactions }),
    mode: "scene"
  };
}
