import type { StudioCodeDockOptions } from "./StudioCodeDock.type";

export function renderStudioCodeDock(options: StudioCodeDockOptions): string {
  return `
    <details class="studio-code-dock" open data-testid="studio-code-dock">
      <summary>
        <span><strong>Generated Raw2D code</strong><small>Updates with every scene edit</small></span>
        <span class="studio-live-badge">Live</span>
      </summary>
      <div class="studio-code-toolbar">
        <span>Canvas · TypeScript</span>
        <button type="button" data-action="copy-canvas-code">Copy code</button>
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
