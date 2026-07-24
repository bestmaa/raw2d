import type { SiteTheme, SiteThemeListener } from "./SiteTheme.type";

const storageKey = "raw2d-site-theme";
const listeners = new Set<SiteThemeListener>();
let activeTheme: SiteTheme = "dark";
let initialized = false;

export function initializeSiteTheme(): void {
  if (initialized) {
    return;
  }

  initialized = true;
  activeTheme = readInitialTheme();
  applyTheme(activeTheme, false);
  document.addEventListener("click", handleThemeClick);
  new MutationObserver(ensureThemeControls).observe(document.body, { childList: true, subtree: true });
}

export function mountSiteThemeControl(root: HTMLElement): void {
  root.querySelector(".site-theme-floating")?.remove();
  const slots = root.querySelectorAll<HTMLElement>("[data-site-theme-mount]");

  if (slots.length === 0) {
    const floating = document.createElement("aside");
    floating.className = "site-theme-floating";
    floating.dataset.siteThemeMount = "true";
    floating.setAttribute("aria-label", "Site color theme");
    root.append(floating);
  }

  ensureThemeControls();
}

export function getSiteTheme(): SiteTheme {
  return activeTheme;
}

export function onSiteThemeChange(listener: SiteThemeListener): () => void {
  listeners.add(listener);
  return (): void => {
    listeners.delete(listener);
  };
}

function handleThemeClick(event: MouseEvent): void {
  const target = event.target;

  if (!(target instanceof Element)) {
    return;
  }

  const button = target.closest<HTMLButtonElement>("[data-site-theme]");

  if (button) {
    applyTheme(readTheme(button.dataset.siteTheme), true);
  }
}

function applyTheme(theme: SiteTheme, persist: boolean): void {
  activeTheme = theme;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  ensureThemeMeta().content = theme === "light" ? "#ffffff" : "#111111";
  syncThemeControls();

  if (persist) {
    storeTheme(theme);
  }

  listeners.forEach((listener) => listener(theme));
}

function ensureThemeControls(): void {
  document.querySelectorAll<HTMLElement>("[data-site-theme-mount]").forEach((mount) => {
    if (!mount.querySelector("[data-site-theme]")) {
      mount.innerHTML = createThemeControlMarkup();
    }
  });
  syncThemeControls();
}

function syncThemeControls(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-site-theme]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.siteTheme === activeTheme));
  });
}

function createThemeControlMarkup(): string {
  return `
    <div class="site-theme-switch" role="group" aria-label="Color theme">
      <button type="button" data-site-theme="dark" aria-pressed="false">Dark</button>
      <button type="button" data-site-theme="light" aria-pressed="false">Light</button>
    </div>
  `;
}

function readInitialTheme(): SiteTheme {
  try {
    const savedTheme = localStorage.getItem(storageKey);

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }
  } catch {
    // Storage can be blocked in privacy-focused browser contexts.
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function storeTheme(theme: SiteTheme): void {
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The selected theme still applies for the current page session.
  }
}

function ensureThemeMeta(): HTMLMetaElement {
  const existing = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

  if (existing) {
    return existing;
  }

  const meta = document.createElement("meta");
  meta.name = "theme-color";
  document.head.append(meta);
  return meta;
}

function readTheme(value: string | undefined): SiteTheme {
  return value === "light" ? "light" : "dark";
}
