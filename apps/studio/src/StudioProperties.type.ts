import type { StudioSceneState } from "./StudioSceneState.type";

export type StudioPropertyInputType = "checkbox" | "color" | "number" | "select" | "text";

export type StudioPropertyId =
  | "x"
  | "y"
  | "width"
  | "height"
  | "radius"
  | "fillColor"
  | "strokeColor"
  | "lineWidth"
  | "text"
  | "font"
  | "align"
  | "moveEnabled"
  | "resizeEnabled";

export interface StudioPropertyOption {
  readonly label: string;
  readonly value: string;
}

export interface StudioPropertyField {
  readonly id: StudioPropertyId;
  readonly label: string;
  readonly value: string;
  readonly inputType: StudioPropertyInputType;
  readonly min?: number;
  readonly step?: number;
  readonly options?: readonly StudioPropertyOption[];
}

export interface StudioPropertyEditOptions {
  readonly scene: StudioSceneState;
  readonly selectedObjectId?: string;
  readonly propertyId: StudioPropertyId;
  readonly value: string;
}

export interface StudioPropertyEditResult {
  readonly handled: boolean;
  readonly scene: StudioSceneState;
}
