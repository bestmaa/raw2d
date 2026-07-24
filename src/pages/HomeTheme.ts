import type { HomeTheme } from "./HomePage.type";

const storageKey = "raw2d-home-theme";

export function mountHomeTheme(
  root: HTMLElement,
  onThemeChange: (theme: HomeTheme) => void
): void {
  const page = root.querySelector<HTMLElement>(".home-page");
  const buttons = root.querySelectorAll<HTMLButtonElement>("[data-home-theme]");

  if (!page) {
    throw new Error("Raw2D home theme root is missing.");
  }

  const applyTheme = (theme: HomeTheme): void => {
    page.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#ffffff" : "#111111");
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.homeTheme === theme));
    });
    onThemeChange(theme);
    storeTheme(theme);
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => applyTheme(readTheme(button.dataset.homeTheme)));
  });

  applyTheme(readInitialTheme());
}

function readInitialTheme(): HomeTheme {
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

function storeTheme(theme: HomeTheme): void {
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The selected theme still applies for the current page session.
  }
}

function readTheme(value: string | undefined): HomeTheme {
  return value === "light" ? "light" : "dark";
}
