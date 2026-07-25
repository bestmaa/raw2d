import type { StudioInspectorModel, StudioInspectorOptions } from "./StudioInspector.type";
import type { StudioPropertyRow } from "./StudioLayout.type";
import type { StudioPropertyField } from "./StudioProperties.type";
import type { StudioMaterialState, StudioSceneObject, StudioSceneState } from "./StudioSceneState.type";
import { flattenStudioSceneObjects } from "./StudioSceneGraph";

export function createStudioInspectorModel(
  scene: StudioSceneState,
  rendererLabel: string,
  options: StudioInspectorOptions = {}
): StudioInspectorModel {
  const selectedObjectIds = options.selectedObjectIds ?? (options.selectedObjectId ? [options.selectedObjectId] : []);
  const entries = flattenStudioSceneObjects(scene);
  const selectedObject = selectedObjectIds.length === 1
    ? entries.find((entry) => entry.object.id === selectedObjectIds[0])?.object
    : undefined;

  return {
    layers: entries.map((entry) => ({
      id: entry.object.id,
      label: entry.object.name,
      type: entry.object.type,
      visible: entry.object.visible ?? true,
      depth: entry.depth
    })),
    properties: createProperties(scene, rendererLabel, selectedObject, selectedObjectIds.length),
    propertyFields: createPropertyFields(selectedObject)
  };
}

function createProperties(
  scene: StudioSceneState,
  rendererLabel: string,
  object: StudioSceneObject | undefined,
  selectedCount: number
): readonly StudioPropertyRow[] {
  const baseRows: readonly StudioPropertyRow[] = [
    { label: "Renderer", value: rendererLabel },
    { label: "Objects", value: String(scene.objects.length) },
    { label: "Selection", value: getSelectionLabel(object, selectedCount) }
  ];

  if (!object) {
    return baseRows;
  }

  return [...baseRows, ...createObjectProperties(object)];
}

function getSelectionLabel(object: StudioSceneObject | undefined, selectedCount: number): string {
  if (selectedCount > 1) {
    return `${selectedCount} objects`;
  }

  return object?.name ?? "None";
}

function createObjectProperties(object: StudioSceneObject): readonly StudioPropertyRow[] {
  const transformRows: readonly StudioPropertyRow[] = [
    { id: "x", label: "X", value: String(object.x) },
    { id: "y", label: "Y", value: String(object.y) },
    { id: "moveEnabled", label: "Move", value: (object.interaction?.movable ?? true) ? "On" : "Off" },
    { id: "resizeEnabled", label: "Resize", value: (object.interaction?.resizable ?? true) ? "On" : "Off" }
  ];

  if (object.type === "rect") {
    return [
      ...transformRows,
      { id: "width", label: "Width", value: String(object.width) },
      { id: "height", label: "Height", value: String(object.height) }
    ];
  }

  if (object.type === "circle") {
    return [...transformRows, { id: "radius", label: "Radius", value: String(object.radius) }];
  }

  if (object.type === "line") {
    return [
      ...transformRows,
      { label: "Start", value: `${object.startX}, ${object.startY}` },
      { label: "End", value: `${object.endX}, ${object.endY}` }
    ];
  }

  if (object.type === "text2d") {
    return [
      ...transformRows,
      { id: "text", label: "Text", value: object.text },
      { id: "font", label: "Font", value: object.font ?? "default" },
      { id: "align", label: "Align", value: object.align ?? "left" }
    ];
  }

  if (object.type === "sprite") {
    return [
      ...transformRows,
      { id: "width", label: "Width", value: String(object.width) },
      { id: "height", label: "Height", value: String(object.height) },
      { label: "Asset", value: object.assetSlot }
    ];
  }

  return [...transformRows, { label: "Children", value: String(object.children.length) }];
}

function createPropertyFields(object: StudioSceneObject | undefined): readonly StudioPropertyField[] {
  if (!object) {
    return [];
  }

  return [...createInteractionFields(object), ...createTransformFields(object), ...createMaterialFields(object), ...createTextFields(object)];
}

function createInteractionFields(object: StudioSceneObject): readonly StudioPropertyField[] {
  return [
    { id: "moveEnabled", label: "Move", value: String(object.interaction?.movable ?? true), inputType: "checkbox" },
    { id: "resizeEnabled", label: "Resize", value: String(object.interaction?.resizable ?? true), inputType: "checkbox" }
  ];
}

function createTransformFields(object: StudioSceneObject): readonly StudioPropertyField[] {
  const fields: StudioPropertyField[] = [
    { id: "x", label: "X", value: String(object.x), inputType: "number", step: 1 },
    { id: "y", label: "Y", value: String(object.y), inputType: "number", step: 1 }
  ];

  if (object.type === "rect" || object.type === "sprite") {
    fields.push(
      { id: "width", label: "Width", value: String(object.width), inputType: "number", min: 1, step: 1 },
      { id: "height", label: "Height", value: String(object.height), inputType: "number", min: 1, step: 1 }
    );
  }

  if (object.type === "circle") {
    fields.push({ id: "radius", label: "Radius", value: String(object.radius), inputType: "number", min: 1, step: 1 });
  }

  return fields;
}

function createMaterialFields(object: StudioSceneObject): readonly StudioPropertyField[] {
  const material = createFallbackMaterial(object.material);

  return [
    { id: "fillColor", label: "Fill", value: material.fillColor, inputType: "color" },
    { id: "strokeColor", label: "Stroke", value: material.strokeColor, inputType: "color" },
    { id: "lineWidth", label: "Line", value: String(material.lineWidth), inputType: "number", min: 0, step: 1 }
  ];
}

function createFallbackMaterial(material: StudioMaterialState | undefined): Required<StudioMaterialState> {
  return {
    fillColor: material?.fillColor ?? "#ffffff",
    strokeColor: material?.strokeColor ?? "#ffffff",
    lineWidth: material?.lineWidth ?? 0
  };
}

function createTextFields(object: StudioSceneObject): readonly StudioPropertyField[] {
  if (object.type !== "text2d") {
    return [];
  }

  return [
    { id: "text", label: "Text", value: object.text, inputType: "text" },
    { id: "font", label: "Font", value: object.font ?? "", inputType: "text" },
    {
      id: "align",
      label: "Align",
      value: object.align ?? "left",
      inputType: "select",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" }
      ]
    }
  ];
}
