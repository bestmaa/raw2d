import type { StudioRawCodeValue } from "./StudioCodeExportValue.type";

export function createStudioRawCode(code: string): StudioRawCodeValue {
  return { kind: "raw-code", code };
}

export function toStudioObjectCode(value: object): string {
  const entries = Object.entries(value).map(([key, item]) => `  ${key}: ${toStudioValueCode(item)}`);
  return `{\n${entries.join(",\n")}\n}`;
}

function toStudioValueCode(value: unknown): string {
  if (isStudioRawCode(value)) {
    return value.code;
  }

  if (typeof value === "object" && value !== null) {
    return toStudioObjectCode(value);
  }

  return JSON.stringify(value) ?? "undefined";
}

function isStudioRawCode(value: unknown): value is StudioRawCodeValue {
  return typeof value === "object"
    && value !== null
    && "kind" in value
    && "code" in value
    && value.kind === "raw-code"
    && typeof value.code === "string";
}
