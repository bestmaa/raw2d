export interface StudioGeneratedInteractionSettings {
  readonly moveEnabled: boolean;
  readonly resizeEnabled: boolean;
}

export type StudioGeneratedInteractionId = keyof StudioGeneratedInteractionSettings;

export interface StudioGeneratedInteractionBindingOptions {
  readonly root: HTMLElement;
  readonly getSettings: () => StudioGeneratedInteractionSettings;
  readonly setSettings: (settings: StudioGeneratedInteractionSettings) => void;
  readonly mount: () => void;
}
