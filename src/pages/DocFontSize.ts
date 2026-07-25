import type { DocFontSize } from "./DocFontSize.type";

const storageKey = "raw2d-doc-font-size";
const fontSizes: readonly DocFontSize[] = ["compact", "comfortable", "large"];
const fontLabels: Readonly<Record<DocFontSize, string>> = {
  compact: "100%",
  comfortable: "115%",
  large: "130%"
};

export function createDocFontSizeControl(): HTMLElement {
  let activeSize = readInitialFontSize();
  const wrapper = document.createElement("div");
  const decrease = createFontButton("−", "Decrease docs font size");
  const value = document.createElement("output");
  const increase = createFontButton("+", "Increase docs font size");

  wrapper.className = "doc-font-control";
  wrapper.setAttribute("role", "group");
  wrapper.setAttribute("aria-label", "Documentation font size");
  value.className = "doc-font-value";
  value.setAttribute("aria-live", "polite");
  wrapper.append(decrease, value, increase);

  const update = (nextSize: DocFontSize, persist: boolean): void => {
    activeSize = nextSize;
    applyDocFontSize(activeSize, persist);
    value.value = fontLabels[activeSize];
    value.textContent = fontLabels[activeSize];
    decrease.disabled = activeSize === fontSizes[0];
    increase.disabled = activeSize === fontSizes[fontSizes.length - 1];
  };

  decrease.addEventListener("click", () => update(stepFontSize(activeSize, -1), true));
  increase.addEventListener("click", () => update(stepFontSize(activeSize, 1), true));
  update(activeSize, false);
  return wrapper;
}

function createFontButton(label: string, ariaLabel: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-label", ariaLabel);
  return button;
}

function stepFontSize(current: DocFontSize, direction: -1 | 1): DocFontSize {
  const index = fontSizes.indexOf(current);
  const nextIndex = Math.max(0, Math.min(fontSizes.length - 1, index + direction));
  return fontSizes[nextIndex] ?? "comfortable";
}

function applyDocFontSize(size: DocFontSize, persist: boolean): void {
  document.documentElement.dataset.docFontSize = size;

  if (!persist) {
    return;
  }

  try {
    localStorage.setItem(storageKey, size);
  } catch {
    // The selected reading size still applies for the current page session.
  }
}

function readInitialFontSize(): DocFontSize {
  try {
    const savedSize = localStorage.getItem(storageKey);

    if (savedSize === "compact" || savedSize === "comfortable" || savedSize === "large") {
      return savedSize;
    }
  } catch {
    // Storage can be blocked in privacy-focused browser contexts.
  }

  return "comfortable";
}
