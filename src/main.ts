import "./style.css";
import "./home.css";
import "./labs.css";
import "./docs.css";
import "./docs-modern.css";
import "./site-theme.css";
import "./doc-reading-controls.css";
import "./visual-pages-theme.css";
import { initializeSiteTheme, mountSiteThemeControl } from "./SiteTheme";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root not found.");
}

initializeSiteTheme();
void renderApp(app);

async function renderApp(root: HTMLElement): Promise<void> {
  await renderRoute(root);
  mountSiteThemeControl(root);
}

async function renderRoute(root: HTMLElement): Promise<void> {
  if (window.location.pathname === "/doc") {
    const { renderDocPage } = await import("./pages/DocPage");
    root.replaceChildren(renderDocPage());
    return;
  }

  if (window.location.pathname === "/readme") {
    const { renderReadmePage } = await import("./pages/ReadmePage");
    root.replaceChildren(renderReadmePage());
    return;
  }

  if (window.location.pathname === "/visual-test") {
    const { renderVisualPixelTestPage } = await import("./pages/VisualPixelTest");
    root.replaceChildren(renderVisualPixelTestPage());
    return;
  }

  if (window.location.pathname === "/benchmark") {
    const { renderBenchmarkPage } = await import("./pages/BenchmarkPage");
    root.replaceChildren(renderBenchmarkPage());
    return;
  }

  if (window.location.pathname === "/cdn-smoke") {
    const { renderCDNSmokePage } = await import("./pages/CDNSmokePage");
    renderCDNSmokePage(root);
    return;
  }

  if (window.location.pathname === "/studio") {
    const { mountStudioApp } = await import("../apps/studio/src/mountStudioApp");
    mountStudioApp(root);
    return;
  }

  if (window.location.pathname === "/examples/webgl-pipeline") {
    const { renderWebGLPipelineExample } = await import("./pages/WebGLPipelineExample");
    renderWebGLPipelineExample(root);
    return;
  }

  const { renderHomePage } = await import("./pages/HomePage");
  renderHomePage(root);
}
