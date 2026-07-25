import type { StudioPropertyBindingOptions } from "./StudioPropertyBindings.type";
import { createStudioCanvasCode } from "./StudioCanvasCodeExport";
import { createStudioInteractionCommand, createStudioMaterialCommand, createStudioTextCommand, createStudioTransformCommand, findStudioObject } from "./StudioCommandFactory";
import { applyStudioPropertyEdit, hasStudioPropertyId } from "./StudioProperties";
import { syncStudioPropertyStatus, syncStudioPropertySummary } from "./StudioPropertySummary";

export function bindStudioPropertyInputs(options: StudioPropertyBindingOptions): void {
  const inputs = options.root.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-property-id]");

  for (const input of inputs) {
    input.addEventListener("input", () => {
      if (!hasStudioPropertyId(input.dataset.propertyId)) {
        return;
      }

      const scene = options.getScene();
      const selectedObjectId = options.getSelectedObjectId();
      const value = input instanceof HTMLInputElement && input.type === "checkbox" ? String(input.checked) : input.value;
      const before = findStudioObject(scene, selectedObjectId);
      const result = applyStudioPropertyEdit({
        scene,
        selectedObjectId,
        propertyId: input.dataset.propertyId,
        value
      });

      if (!result.handled) {
        return;
      }

      const after = findStudioObject(result.scene, selectedObjectId);
      const command = before && after
        ? createStudioTransformCommand(before, after) ??
          createStudioMaterialCommand(before, after) ??
          createStudioTextCommand(before, after) ??
          createStudioInteractionCommand(scene, result.scene, before.id)
        : undefined;

      if (command) {
        options.applyCommand(command, {
          renderRuntimeOnly: input instanceof HTMLInputElement,
          statusMessage: "Property updated"
        });
        syncGeneratedCode(options);
        syncStudioPropertySummary(options.root, input.dataset.propertyId, input.type === "checkbox" ? (input.checked ? "On" : "Off") : value);
        syncStudioPropertyStatus(options.root, "Property updated");
        return;
      }

      options.setScene(result.scene);
      options.renderRuntimeScene();
    });
  }
}

function syncGeneratedCode(options: StudioPropertyBindingOptions): void {
  const code = options.root.querySelector<HTMLElement>('[data-testid="studio-code-dock"] code');
  if (code) code.textContent = createStudioCanvasCode({ scene: options.getScene() });
}
