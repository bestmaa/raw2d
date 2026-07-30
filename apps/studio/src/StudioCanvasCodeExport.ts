import type {
  CopyStudioSelectedObjectCodeOptions,
  CopyStudioCanvasCodeOptions,
  DownloadStudioCanvasCodeOptions,
  StudioCanvasCodeExportOptions,
  StudioSelectedObjectCodeOptions
} from "./StudioCanvasCodeExport.type";
import { createStudioRawCode, toStudioObjectCode } from "./StudioCodeExportValue";
import type { StudioSceneObject } from "./StudioSceneState.type";

export function createStudioCanvasCode(options: StudioCanvasCodeExportOptions): string {
  const selector = options.canvasSelector ?? "#raw2d-canvas";
  const width = options.width ?? 800;
  const height = options.height ?? 600;
  const backgroundColor = options.backgroundColor ?? "#0a121c";
  const interactions = options.interactions ?? { moveEnabled: true, resizeEnabled: true };
  const hasInteractions = options.scene.objects.length > 0
    && (interactions.moveEnabled || interactions.resizeEnabled);
  const imports = collectCanvasCodeImports(options.scene.objects, hasInteractions);
  const objectCode = options.scene.objects
    .map((object, index) => createObjectCode(object, `object${index + 1}`, "scene", hasInteractions ? interactions : undefined))
    .join("\n\n");

  return [
    `import { ${imports.join(", ")} } from "raw2d";`,
    "",
    `const canvas = document.querySelector<HTMLCanvasElement>(${JSON.stringify(selector)});`,
    "",
    "if (!canvas) {",
    "  throw new Error(\"Canvas element not found.\");",
    "}",
    "",
    "const scene = new Scene();",
    `const camera = new Camera2D(${toStudioObjectCode(options.scene.camera)});`,
    "const renderer = new Canvas({",
    "  canvas,",
    `  width: ${width},`,
    `  height: ${height},`,
    `  backgroundColor: ${JSON.stringify(backgroundColor)}`,
    "});",
    "",
    ...(hasInteractions ? createInteractionSetup(interactions, width, height) : []),
    objectCode,
    "",
    ...(hasInteractions
      ? createRenderFunction(interactions.resizeEnabled)
      : ["renderer.render(scene, camera);"])
  ].filter((line) => line !== undefined).join("\n");
}

export async function copyStudioCanvasCode(options: CopyStudioCanvasCodeOptions): Promise<string> {
  const code = createStudioCanvasCode(options);
  const clipboard = options.clipboard ?? navigator.clipboard;

  await clipboard.writeText(code);
  return code;
}

export function createStudioSelectedObjectCode(options: StudioSelectedObjectCodeOptions): string | undefined {
  const object = findStudioObject(options.scene.objects, options.selectedObjectId);
  return object ? createObjectSnippet(object, "object1") : undefined;
}

export async function copyStudioSelectedObjectCode(options: CopyStudioSelectedObjectCodeOptions): Promise<string> {
  const code = createStudioSelectedObjectCode(options);

  if (!code) {
    throw new Error("Selected object not found.");
  }

  await (options.clipboard ?? navigator.clipboard).writeText(code);
  return code;
}

export function createStudioCanvasCodeFilename(sceneName: string): string {
  const safeName = sceneName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${safeName || "raw2d-scene"}.raw2d.ts`;
}

export function downloadStudioCanvasCode(options: DownloadStudioCanvasCodeOptions): string {
  const code = createStudioCanvasCode(options);
  const documentRef = options.documentRef ?? document;
  const urlRef = options.urlRef ?? URL;
  const objectUrl = urlRef.createObjectURL(new Blob([`${code}\n`], { type: "text/typescript;charset=utf-8" }));
  const anchor = documentRef.createElement("a");

  anchor.href = objectUrl;
  anchor.download = createStudioCanvasCodeFilename(options.scene.name);
  anchor.click();
  urlRef.revokeObjectURL(objectUrl);
  return code;
}

function collectCanvasCodeImports(
  objects: readonly StudioSceneObject[],
  includeInteractions: boolean
): readonly string[] {
  const names = new Set<string>(["BasicMaterial", "Camera2D", "Canvas", "Scene"]);

  if (includeInteractions) names.add("InteractionController");

  for (const object of objects) {
    names.add(getClassName(object));
    if (object.type === "sprite") names.add("Texture");
    if (object.type === "group") {
      for (const childImport of collectCanvasCodeImports(object.children, false)) {
        names.add(childImport);
      }
    }
  }

  return [...names].sort();
}

function createObjectCode(
  object: StudioSceneObject,
  variableName: string,
  parentName: string,
  interactions: NonNullable<StudioCanvasCodeExportOptions["interactions"]> | undefined
): string {
  const lines = [
    `const ${variableName} = new ${getClassName(object)}(${createObjectOptionsCode(object)});`,
    `${parentName}.add(${variableName});`
  ];

  if (interactions) {
    lines.push(`interaction.attach(${variableName}, ${toStudioObjectCode({
      select: true,
      drag: interactions.moveEnabled && (object.interaction?.movable ?? true),
      resize: interactions.resizeEnabled && (object.interaction?.resizable ?? true)
    })});`);
  }

  if (object.type === "group") {
    lines.push(...object.children.map((child, index) => createObjectCode(child, `${variableName}Child${index + 1}`, variableName, interactions)));
  }

  return lines.join("\n");
}

function createObjectSnippet(object: StudioSceneObject, variableName: string): string {
  const lines = [`const ${variableName} = new ${getClassName(object)}(${createObjectOptionsCode(object)});`];

  if (object.type === "group") {
    lines.push(...object.children.map((child, index) => createObjectCode(child, `${variableName}Child${index + 1}`, variableName, undefined)));
  }

  return lines.join("\n");
}

function findStudioObject(objects: readonly StudioSceneObject[], objectId: string): StudioSceneObject | undefined {
  for (const object of objects) {
    if (object.id === objectId) return object;
    if (object.type === "group") {
      const child = findStudioObject(object.children, objectId);
      if (child) return child;
    }
  }

  return undefined;
}

function createInteractionSetup(
  interactions: NonNullable<StudioCanvasCodeExportOptions["interactions"]>,
  width: number,
  height: number
): readonly string[] {
  return [
    "const interaction = new InteractionController({",
    "  canvas,",
    "  scene,",
    "  camera,",
    `  width: ${width},`,
    `  height: ${height},`,
    "  onChange: () => render()",
    "});",
    "",
    "interaction.enableSelection();",
    ...(interactions.moveEnabled ? ["interaction.enableDrag();"] : []),
    ...(interactions.resizeEnabled ? ["interaction.enableResize();"] : []),
    ""
  ];
}

function createRenderFunction(includeResizeHandles: boolean): readonly string[] {
  const renderBody = includeResizeHandles
    ? [
        "  renderer.render(scene, camera);",
        "  const context = renderer.getContext();",
        "  context.save();",
        "  context.fillStyle = \"#facc15\";",
        "  context.strokeStyle = \"#0a121c\";",
        "  context.lineWidth = 2;",
        "  context.scale(camera.zoom, camera.zoom);",
        "  context.translate(-camera.x, -camera.y);",
        "",
        "  for (const handle of interaction.getResizeHandles()) {",
        "    context.fillRect(handle.x, handle.y, handle.width, handle.height);",
        "    context.strokeRect(handle.x, handle.y, handle.width, handle.height);",
        "  }",
        "",
        "  context.restore();"
      ]
    : ["  renderer.render(scene, camera);"];

  return ["function render(): void {", ...renderBody, "}", "", "render();"];
}

function createObjectOptionsCode(object: StudioSceneObject): string {
  const entries = createBaseEntries(object);

  if (object.type === "rect") entries.push(["width", object.width], ["height", object.height]);
  else if (object.type === "circle") entries.push(["radius", object.radius]);
  else if (object.type === "line") entries.push(["startX", object.startX], ["startY", object.startY], ["endX", object.endX], ["endY", object.endY]);
  else if (object.type === "text2d") {
    const align = object.align ?? "left";
    entries.push(["text", object.text], ["font", object.font], ["align", align], ["origin", align]);
  }
  else if (object.type === "sprite") entries.push(["texture", createPlaceholderTextureCode(object.assetSlot)], ["width", object.width], ["height", object.height]);

  return toStudioObjectCode(Object.fromEntries(entries.filter(([, value]) => value !== undefined)));
}

function createBaseEntries(object: StudioSceneObject): Array<[string, unknown]> {
  const material = object.material
    ? createStudioRawCode(`new BasicMaterial(${toStudioObjectCode(object.material)})`)
    : undefined;
  return [["name", object.name], ["x", object.x], ["y", object.y], ["visible", object.visible], ["material", material]];
}

function getClassName(object: StudioSceneObject): string {
  if (object.type === "group") return "Group2D";
  if (object.type === "text2d") return "Text2D";
  return object.type.charAt(0).toUpperCase() + object.type.slice(1);
}

function createPlaceholderTextureCode(id: string): object {
  return createStudioRawCode(
    `new Texture({ source: document.createElement("canvas"), id: ${JSON.stringify(id)}, width: 1, height: 1 })`
  );
}
