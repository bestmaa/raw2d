import type { StudioLayoutOptions, StudioLayerItem, StudioPropertyRow, StudioToolItem } from "./StudioLayout.type";
import type { StudioPropertyField } from "./StudioProperties.type";
import type { StudioStatsPanelModel, StudioStatsRow } from "./StudioStats.type";
import { renderStudioAssetPanel } from "./StudioAssetPanel";
import { renderStudioCodeDock } from "./StudioCodeDock";
import { studioRendererOptions } from "./StudioRenderer";
import { renderStudioToolbar } from "./StudioToolbar";

const tools: readonly StudioToolItem[] = [
  { id: "select", label: "Select / Move", shortcut: "V", icon: "↖" },
  { id: "rect", label: "Rectangle", shortcut: "R", icon: "□" },
  { id: "circle", label: "Circle", shortcut: "C", icon: "○" },
  { id: "line", label: "Line", shortcut: "L", icon: "╱" },
  { id: "text", label: "Text", shortcut: "T", icon: "T" },
  { id: "sprite", label: "Image", shortcut: "S", icon: "▧" }
];

function renderTool(tool: StudioToolItem): string {
  return `
    <button class="studio-tool" type="button" data-tool="${tool.id}" title="${tool.label} (${tool.shortcut})">
      <span class="studio-tool-icon" aria-hidden="true">${tool.icon}</span>
      <span class="studio-tool-label">${tool.label}</span>
      <kbd>${tool.shortcut}</kbd>
    </button>
  `;
}

function renderLayer(layer: StudioLayerItem, selectedLayerIds: readonly string[] | undefined): string {
  const isSelected = selectedLayerIds?.includes(layer.id) ?? false;
  const indent = ` style="padding-left: ${(layer.depth ?? 0) * 12}px"`;

  return `
    <div class="studio-layer-row"${indent}>
      <button class="studio-layer${isSelected ? " is-selected" : ""}" type="button" data-layer-action="select" data-layer-id="${layer.id}">
        <span>${layer.label}</span>
        <small>${layer.type}</small>
      </button>
      <button type="button" data-layer-action="toggle-visibility" data-layer-id="${layer.id}">${layer.visible ? "Hide" : "Show"}</button>
      <button type="button" data-layer-action="move-up" data-layer-id="${layer.id}">Up</button>
      <button type="button" data-layer-action="move-down" data-layer-id="${layer.id}">Down</button>
    </div>
  `;
}

function renderRendererSwitch(activeLabel: string): string {
  return studioRendererOptions
    .map((option) => {
      const isActive = option.label === activeLabel;
      return `
        <button class="studio-renderer-option${isActive ? " is-active" : ""}" type="button" data-renderer="${option.mode}">
          <span>${option.label}</span>
          <small>${option.description}</small>
        </button>
      `;
    })
    .join("");
}

function renderGeneratedInteractions(options: StudioLayoutOptions["generatedInteractions"]): string {
  return `
    <p class="studio-interaction-help">Choose the runtime controls included in generated and copied code.</p>
    <div class="studio-interaction-options">
      ${renderInteractionToggle("moveEnabled", "Move", "Drag selected objects", options.moveEnabled)}
      ${renderInteractionToggle("resizeEnabled", "Resize", "Resize with selection handles", options.resizeEnabled)}
    </div>
  `;
}

function renderInteractionToggle(id: string, label: string, description: string, checked: boolean): string {
  return `
    <label class="studio-interaction-toggle">
      <span><strong>${label}</strong><small>${description}</small></span>
      <input type="checkbox" data-generated-interaction="${id}"${checked ? " checked" : ""}>
    </label>
  `;
}

function renderProperty(row: StudioPropertyRow): string {
  const summaryId = row.id ? ` data-property-summary-id="${row.id}"` : "";
  return `
    <div class="studio-property">
      <span>${row.label}</span>
      <strong${summaryId}>${row.value}</strong>
    </div>
  `;
}

function renderPropertyField(field: StudioPropertyField): string {
  const min = field.min === undefined ? "" : ` min="${field.min}"`;
  const step = field.step === undefined ? "" : ` step="${field.step}"`;

  const control = field.inputType === "checkbox"
    ? `<input type="checkbox" data-property-id="${field.id}"${field.value === "true" ? " checked" : ""}>`
    : field.inputType === "select"
    ? `<select data-property-id="${field.id}">${(field.options ?? []).map((option) => `<option value="${option.value}"${option.value === field.value ? " selected" : ""}>${option.label}</option>`).join("")}</select>`
    : `<input type="${field.inputType}" value="${field.value}" data-property-id="${field.id}"${min}${step}>`;

  return `
    <label class="studio-property-field">
      <span>${field.label}</span>
      ${control}
    </label>
  `;
}

function renderStatsRow(row: StudioStatsRow): string {
  return `
    <div class="studio-stat-row">
      <span>${row.label}</span>
      <strong>${row.value}</strong>
    </div>
  `;
}

function renderMinimap(options: StudioLayoutOptions["minimap"]): string {
  const itemHtml = options.items.map((item) => `
    <span class="studio-minimap-item${item.selected ? " is-selected" : ""}" style="${toMinimapStyle(item)}"></span>
  `).join("");
  return `
    <div class="studio-minimap" data-minimap style="aspect-ratio: ${options.width} / ${options.height}">
      ${itemHtml}
      <span class="studio-minimap-viewport" style="${toMinimapStyle(options.viewport)}"></span>
    </div>
  `;
}

function toMinimapStyle(bounds: { readonly x: number; readonly y: number; readonly width: number; readonly height: number }): string {
  return `left:${bounds.x}%;top:${bounds.y}%;width:${bounds.width}%;height:${bounds.height}%`;
}

export function renderStudioStatsPanel(stats: StudioStatsPanelModel): string {
  return `
    <div class="studio-stats" data-stats-renderer="${stats.renderer}">
      ${stats.rows.map(renderStatsRow).join("")}
      ${stats.note ? `<p>${stats.note}</p>` : ""}
    </div>
  `;
}

export function renderStudioLayout(options: StudioLayoutOptions): string {
  return `
    <section class="studio-shell" aria-label="Raw2D Studio">
      ${renderStudioToolbar({ sceneName: options.sceneName, objectCount: options.objectCount })}
      <div class="studio-grid">
        <aside class="studio-panel studio-tools" aria-label="Tools">
          <h2>Create</h2>
          <div class="studio-stack">${tools.map(renderTool).join("")}</div>
        </aside>
        <section class="studio-workspace" aria-label="Canvas workspace">
          <div class="studio-stage-header">
            <span>Canvas workspace</span>
            <span>800 x 600</span>
          </div>
          <div class="studio-canvas-placeholder" data-testid="studio-workspace">
            <div class="studio-artboard">
              <canvas class="studio-canvas" width="800" height="600" tabindex="0" aria-label="Raw2D Studio canvas"></canvas>
              ${options.objectCount === 0 ? `<div class="studio-empty-state"><strong>Start creating</strong><span>Choose a shape, load the sample, or import an image.</span></div>` : ""}
            </div>
          </div>
          ${renderStudioCodeDock({ code: options.generatedCode })}
          <footer class="studio-statusbar">
            <span data-studio-status><i></i>${options.statusMessage}</span><span>${options.rendererLabel} renderer · ${options.objectCount} objects · 800 × 600</span>
          </footer>
        </section>
        <aside class="studio-panel studio-inspector" aria-label="Inspector">
          <details open>
            <summary>Renderer</summary>
            <div class="studio-renderer-switch">${renderRendererSwitch(options.rendererLabel)}</div>
          </details>
          <details open>
            <summary>Generated interactions</summary>
            ${renderGeneratedInteractions(options.generatedInteractions)}
          </details>
          <details>
            <summary>Performance</summary>
            ${renderStudioStatsPanel(options.stats)}
          </details>
          <details>
            <summary>Navigator</summary>
            ${renderMinimap(options.minimap)}
          </details>
          <details open>
            <summary>Assets</summary>
            ${renderStudioAssetPanel(options.assets)}
          </details>
          <details open>
            <summary>Layers</summary>
            <div class="studio-stack">${renderLayers(options.layers, options.selectedLayerIds ?? (options.selectedLayerId ? [options.selectedLayerId] : []))}</div>
          </details>
          <details open>
            <summary>Properties</summary>
            <div class="studio-stack">${options.properties.map(renderProperty).join("")}</div>
            <div class="studio-property-fields">${options.propertyFields.map(renderPropertyField).join("")}</div>
          </details>
        </aside>
      </div>
    </section>
  `;
}

function renderLayers(layers: readonly StudioLayerItem[], selectedLayerIds: readonly string[]): string {
  if (layers.length === 0) {
    return `<p class="studio-panel-empty" data-layers-empty>No layers yet. Create a shape or load the sample.</p>`;
  }

  return layers.map((layer) => renderLayer(layer, selectedLayerIds)).join("");
}
