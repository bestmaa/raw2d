import { pickStudioObjectId } from "./StudioDrag";
import type { StudioPoint } from "./StudioDrag.type";
import type { MoveStudioObjectsOptions, StudioMultiDragStart } from "./StudioMultiDrag.type";
import { flattenStudioSceneObjects, mapStudioSceneObjects } from "./StudioSceneGraph";
import { normalizeStudioSelection } from "./StudioSelection";
import type { StudioSceneState } from "./StudioSceneState.type";

export function startStudioMultiDrag(
  scene: StudioSceneState,
  selectedObjectIds: readonly string[],
  pointer: StudioPoint
): StudioMultiDragStart | undefined {
  const selection = normalizeStudioSelection({ scene, selectedObjectIds });
  const pickedId = pickStudioObjectId(scene, pointer);
  const entries = flattenStudioSceneObjects(scene).filter((entry) => selection.includes(entry.object.id));

  if (selection.length < 2 || !pickedId || !selection.includes(pickedId) || entries.some((entry) => entry.object.interaction?.movable === false)) {
    return undefined;
  }

  return {
    selectedObjectIds: selection,
    session: {
      objectIds: selection,
      startPointer: pointer,
      startObjects: entries.map((entry) => ({ ...entry.object }))
    }
  };
}

export function moveStudioObjects(options: MoveStudioObjectsOptions): StudioSceneState {
  const currentObjects = flattenStudioSceneObjects(options.scene)
    .filter((entry) => options.session.objectIds.includes(entry.object.id));

  if (currentObjects.some((entry) => entry.object.interaction?.movable === false)) {
    return options.scene;
  }

  const deltaX = options.pointer.x - options.session.startPointer.x;
  const deltaY = options.pointer.y - options.session.startPointer.y;

  return {
    ...options.scene,
    objects: mapStudioSceneObjects(options.scene.objects, (object) => {
      const startObject = options.session.startObjects.find((candidate) => candidate.id === object.id);

      if (!startObject) {
        return object;
      }

      return {
        ...object,
        x: Math.round(startObject.x + deltaX),
        y: Math.round(startObject.y + deltaY)
      };
    })
  };
}
