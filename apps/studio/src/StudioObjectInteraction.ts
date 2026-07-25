import type { StudioObjectInteractionState, StudioSceneObject } from "./StudioSceneState.type";

export function createDefaultStudioObjectInteraction(): StudioObjectInteractionState {
  return { movable: true, resizable: true };
}

export function parseStudioObjectInteraction(value: unknown): StudioObjectInteractionState {
  if (value === undefined) {
    return createDefaultStudioObjectInteraction();
  }

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Studio object interaction must be an object.");
  }

  const interaction = value as Record<string, unknown>;
  if (typeof interaction.movable !== "boolean" || typeof interaction.resizable !== "boolean") {
    throw new Error("Studio object interaction movable and resizable fields must be booleans.");
  }

  return { movable: interaction.movable, resizable: interaction.resizable };
}

export function isStudioObjectMovable(object: StudioSceneObject): boolean {
  return object.interaction?.movable ?? true;
}

export function isStudioObjectResizable(object: StudioSceneObject): boolean {
  return object.interaction?.resizable ?? true;
}
