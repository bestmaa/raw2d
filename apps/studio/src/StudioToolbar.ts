import type { StudioToolbarOptions } from "./StudioToolbar.type";

const arrangeActions = [
  ["align-left", "Align left"],
  ["align-center", "Align center"],
  ["align-right", "Align right"],
  ["align-top", "Align top"],
  ["align-middle", "Align middle"],
  ["align-bottom", "Align bottom"],
  ["distribute-horizontal", "Distribute horizontal"],
  ["distribute-vertical", "Distribute vertical"],
  ["snap-grid", "Snap to grid"]
] as const;

export function renderStudioToolbar(options: StudioToolbarOptions): string {
  return `
    <header class="studio-topbar">
      <a class="studio-brand" href="/" aria-label="Raw2D home">
        <span class="studio-brand-mark">R2</span>
        <span><strong>Raw2D Studio</strong><small>${options.sceneName} · ${options.objectCount} objects</small></span>
      </a>
      <div class="studio-theme-slot" data-site-theme-mount></div>
      <nav class="studio-primary-actions" aria-label="Project actions">
        ${button("new-scene", "New", "⌘N")}
        ${button("sample-scene", "Sample")}
        ${button("save-scene", "Save JSON", "⌘S", "is-primary")}
        ${button("load-scene", "Open JSON")}
      </nav>
    </header>
    <nav class="studio-commandbar" aria-label="Studio actions">
      <div class="studio-command-group" aria-label="History">
        ${button("undo", "Undo", "⌘Z")}
        ${button("redo", "Redo", "⇧⌘Z")}
      </div>
      <div class="studio-command-group" aria-label="Selection edits">
        ${button("copy-selection", "Copy", "⌘C")}
        ${button("paste-selection", "Paste", "⌘V")}
        ${button("duplicate", "Duplicate", "⌘D")}
        ${button("group", "Group", "⌘G")}
        ${button("ungroup", "Ungroup")}
      </div>
      ${menu("Arrange", arrangeActions)}
      ${menu("View", [["zoom-selection", "Zoom to selection"], ["fit-scene", "Fit scene"]])}
      ${menu("Export", [["download-canvas-code", "Download TypeScript"], ["export-png", "Export PNG"], ["copy-canvas-code", "Copy Canvas code"], ["copy-webgl-code", "Copy WebGL code"]])}
      <span class="studio-command-spacer"></span>
      <a class="studio-command-link" href="/doc#recipe-studio-code">Guide</a>
    </nav>
    <input type="file" accept="application/json,.json" data-scene-load-input hidden>
  `;
}

function button(action: string, label: string, shortcut?: string, className = ""): string {
  return `<button class="${className}" type="button" data-action="${action}"><span>${label}</span>${shortcut ? `<kbd>${shortcut}</kbd>` : ""}</button>`;
}

function menu(label: string, actions: readonly (readonly [string, string])[]): string {
  return `
    <details class="studio-menu">
      <summary>${label}<span aria-hidden="true">⌄</span></summary>
      <div class="studio-menu-popover">${actions.map(([action, title]) => button(action, title)).join("")}</div>
    </details>
  `;
}
