import type {
  StudioGeneratedInteractionBindingOptions,
  StudioGeneratedInteractionId,
  StudioGeneratedInteractionSettings
} from "./StudioGeneratedInteractions.type";

export function createDefaultStudioGeneratedInteractions(): StudioGeneratedInteractionSettings {
  return { moveEnabled: true, resizeEnabled: true };
}

export function bindStudioGeneratedInteractions(options: StudioGeneratedInteractionBindingOptions): void {
  const inputs = options.root.querySelectorAll<HTMLInputElement>("[data-generated-interaction]");

  for (const input of inputs) {
    input.addEventListener("change", () => {
      const id = input.dataset.generatedInteraction as StudioGeneratedInteractionId | undefined;

      if (!id) {
        return;
      }

      options.setSettings({ ...options.getSettings(), [id]: input.checked });
      options.mount();
    });
  }
}
