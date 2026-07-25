import type { StudioPoint } from "./StudioDrag.type";
import { resizeStudioBounds, resizeStudioBoxObject, resizeStudioCircleObject, resizeStudioSquareBounds } from "./StudioBoxResize";
import {
  createStudioLineResizeHandles,
  getStudioLineBounds,
  getStudioLineResizeState,
  resizeStudioLineEndpoint
} from "./StudioLineResize";
import { getStudioObjectBounds } from "./StudioObjectBounds";
import { getStudioTextResizeState, resizeStudioTextObject } from "./StudioTextResize";
import { findStudioSceneObject, mapStudioSceneObjects } from "./StudioSceneGraph";
import type {
  ResizeStudioObjectOptions,
  StudioResizeBounds,
  StudioResizeHandle,
  StudioResizeStart
} from "./StudioResize.type";
import type {
  StudioCircleState,
  StudioLineState,
  StudioRectState,
  StudioSceneObject,
  StudioSceneState,
  StudioSpriteState,
  StudioTextState
} from "./StudioSceneState.type";

const handleSize = 10;
const handleHitPadding = 5;

export function getStudioResizeHandles(
  scene: StudioSceneState,
  selectedObjectId: string | undefined
): readonly StudioResizeHandle[] {
  const line = getResizableWorldLine(scene, selectedObjectId);

  if (line) {
    return createStudioLineResizeHandles(line);
  }

  const bounds = getResizableWorldObjectBounds(scene, selectedObjectId);

  if (!bounds) {
    return [];
  }

  return [
    { id: "top-left", x: bounds.x, y: bounds.y, size: handleSize },
    { id: "top-right", x: bounds.x + bounds.width, y: bounds.y, size: handleSize },
    { id: "bottom-left", x: bounds.x, y: bounds.y + bounds.height, size: handleSize },
    { id: "bottom-right", x: bounds.x + bounds.width, y: bounds.y + bounds.height, size: handleSize }
  ];
}

export function startStudioResize(
  scene: StudioSceneState,
  selectedObjectId: string | undefined,
  pointer: StudioPoint
): StudioResizeStart | undefined {
  const bounds = getResizableObjectBounds(scene, selectedObjectId);

  if (!selectedObjectId || !bounds) {
    return undefined;
  }

  const handle = getStudioResizeHandles(scene, selectedObjectId).find((candidate) => containsHandle(candidate, pointer));
  const line = getResizableLine(scene, selectedObjectId);
  const worldLine = getResizableWorldLine(scene, selectedObjectId);
  const text = getResizableText(scene, selectedObjectId);

  if (!handle) {
    return undefined;
  }

  return {
    selectedObjectId,
    session: {
      objectId: selectedObjectId,
      handleId: handle.id,
      startPointer: pointer,
      startBounds: bounds ?? getStudioLineBounds(line),
      ...(worldLine ? { startLine: getStudioLineResizeState(worldLine) } : {}),
      ...(text ? { startText: getStudioTextResizeState(text) } : {})
    }
  };
}

export function resizeStudioObject(options: ResizeStudioObjectOptions): StudioSceneState {
  const delta = {
    x: options.pointer.x - options.session.startPointer.x,
    y: options.pointer.y - options.session.startPointer.y
  };

  return {
    ...options.scene,
    objects: mapStudioSceneObjects(options.scene.objects, (object) => {
      if (object.id !== options.session.objectId) {
        return object;
      }

      if (object.interaction?.resizable === false) {
        return object;
      }

      if (object.type === "line" && options.session.startLine) {
        return resizeStudioLineEndpoint({
          object,
          handleId: options.session.handleId,
          startLine: options.session.startLine,
          pointer: options.pointer
        });
      }

      if (isBoxResizableObject(object)) {
        return resizeStudioBoxObject(object, resizeStudioBounds(options.session.startBounds, options.session.handleId, delta));
      }

      if (object.type === "circle") {
        return resizeStudioCircleObject(object, resizeStudioSquareBounds(options.session.startBounds, options.session.handleId, delta));
      }

      if (object.type === "text2d") {
        return resizeStudioTextObject({
          object,
          bounds: resizeStudioBounds(options.session.startBounds, options.session.handleId, delta)
        });
      }

      return object;
    })
  };
}

export function drawStudioResizeHandles(
  context: CanvasRenderingContext2D,
  scene: StudioSceneState,
  selectedObjectId: string | undefined
): void {
  const handles = getStudioResizeHandles(scene, selectedObjectId);

  if (handles.length === 0) {
    return;
  }

  context.save();
  context.scale(scene.camera.zoom, scene.camera.zoom);
  context.translate(-scene.camera.x, -scene.camera.y);
  drawStudioResizeOutline(context, scene, selectedObjectId);
  context.fillStyle = "#facc15";
  context.strokeStyle = "#0a121c";
  context.lineWidth = 2;

  for (const handle of handles) {
    context.fillRect(handle.x - handle.size / 2, handle.y - handle.size / 2, handle.size, handle.size);
    context.strokeRect(handle.x - handle.size / 2, handle.y - handle.size / 2, handle.size, handle.size);
  }

  context.restore();
}

function drawStudioResizeOutline(
  context: CanvasRenderingContext2D,
  scene: StudioSceneState,
  selectedObjectId: string | undefined
): void {
  const bounds = getResizableWorldObjectBounds(scene, selectedObjectId);

  if (!bounds || getResizableWorldLine(scene, selectedObjectId)) {
    return;
  }

  context.strokeStyle = "#facc15";
  context.lineWidth = 1.5;
  context.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
}

function getResizableObjectBounds(scene: StudioSceneState, objectId: string | undefined): StudioResizeBounds | undefined {
  const object = findStudioSceneObject(scene, objectId)?.object;

  if (!object || !isResizableObject(object)) {
    return undefined;
  }

  return getStudioObjectBounds(object);
}

function getResizableWorldObjectBounds(scene: StudioSceneState, objectId: string | undefined): StudioResizeBounds | undefined {
  const entry = findStudioSceneObject(scene, objectId);

  if (!entry || !isResizableObject(entry.object)) {
    return undefined;
  }

  const bounds = getStudioObjectBounds(entry.object);
  const parentOffset = getEntryParentOffset(entry);
  return { ...bounds, x: bounds.x + parentOffset.x, y: bounds.y + parentOffset.y };
}

function getResizableLine(scene: StudioSceneState, objectId: string | undefined): StudioLineState | undefined {
  const object = findStudioSceneObject(scene, objectId)?.object;

  return object?.type === "line" ? object : undefined;
}

function getResizableWorldLine(scene: StudioSceneState, objectId: string | undefined): StudioLineState | undefined {
  const entry = findStudioSceneObject(scene, objectId);

  return entry?.object.type === "line" ? { ...entry.object, x: entry.worldX, y: entry.worldY } : undefined;
}

function getResizableText(scene: StudioSceneState, objectId: string | undefined): StudioTextState | undefined {
  const object = findStudioSceneObject(scene, objectId)?.object;

  return object?.type === "text2d" ? object : undefined;
}

function isResizableObject(object: StudioSceneObject): object is StudioCircleState | StudioLineState | StudioRectState | StudioSpriteState | StudioTextState {
  return object.interaction?.resizable !== false && (
    object.type === "circle" || object.type === "line" || object.type === "text2d" || isBoxResizableObject(object)
  );
}

function isBoxResizableObject(object: StudioSceneObject): object is StudioRectState | StudioSpriteState {
  return object.type === "rect" || object.type === "sprite";
}

function getEntryParentOffset(entry: { readonly object: StudioSceneObject; readonly worldX: number; readonly worldY: number }): StudioPoint {
  return { x: entry.worldX - entry.object.x, y: entry.worldY - entry.object.y };
}

function containsHandle(handle: StudioResizeHandle, pointer: StudioPoint): boolean {
  const radius = handle.size / 2 + handleHitPadding;

  return (
    pointer.x >= handle.x - radius &&
    pointer.x <= handle.x + radius &&
    pointer.y >= handle.y - radius &&
    pointer.y <= handle.y + radius
  );
}
