import type { StudioPropertyId } from "./StudioProperties.type";

export function syncStudioPropertySummary(root: ParentNode, propertyId: StudioPropertyId, value: string): void {
  const summary = root.querySelector<HTMLElement>(`[data-property-summary-id="${propertyId}"]`);

  if (summary) {
    summary.textContent = value;
  }
}

export function syncStudioPropertyStatus(root: ParentNode, message: string): void {
  const status = root.querySelector<HTMLElement>("[data-studio-status]");

  if (status) {
    const marker = status.querySelector("i")?.outerHTML ?? "";
    status.innerHTML = `${marker}${message}`;
  }
}
