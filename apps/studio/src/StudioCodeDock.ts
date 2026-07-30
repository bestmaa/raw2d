import type { StudioCodeDockOptions } from "./StudioCodeDock.type";

export function renderStudioCodeDock(options: StudioCodeDockOptions): string {
  const isSelection = options.mode === "selection";
  const title = isSelection ? "Selected object code" : "Generated Raw2D code";
  const description = isSelection ? "Constructor for the current selection" : "Runnable TypeScript · JSON reopens the design";
  const toolbarLabel = isSelection ? "Canvas · selected object" : "Canvas · public raw2d API";
  const actions = isSelection
    ? `<button type="button" data-action="copy-selected-code">Copy object code</button>`
    : `
          <button type="button" data-action="download-canvas-code">Download .ts</button>
          <button type="button" data-action="copy-canvas-code">Copy code</button>
        `;

  return `
    <details class="studio-code-dock" open data-testid="studio-code-dock">
      <summary>
        <span><strong>${title}</strong><small>${description}</small></span>
        <span class="studio-live-badge">Live</span>
      </summary>
      <div class="studio-code-toolbar">
        <span>${toolbarLabel}</span>
        <span class="studio-code-actions">${actions}</span>
      </div>
      <pre><code>${escapeHtml(options.code)}</code></pre>
    </details>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
