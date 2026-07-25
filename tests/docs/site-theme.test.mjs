import { existsSync, readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const main = readFileSync("src/main.ts", "utf8");
const theme = readFileSync("src/SiteTheme.ts", "utf8");
const themeCss = readFileSync("src/site-theme.css", "utf8");
const visualThemeCss = readFileSync("src/visual-pages-theme.css", "utf8");
const docsSidebar = readFileSync("src/pages/DocSidebar.ts", "utf8");
const readme = readFileSync("src/pages/ReadmePage.ts", "utf8");
const studioToolbar = readFileSync("apps/studio/src/StudioToolbar.ts", "utf8");
const studioTheme = readFileSync("apps/studio/src/theme.css", "utf8");
const studioMount = readFileSync("apps/studio/src/mountStudioApp.ts", "utf8");
const viteConfig = readFileSync("vite.docs.config.ts", "utf8");

test("site theme initializes once and mounts on every SPA route", () => {
  assert.match(main, /initializeSiteTheme/);
  assert.match(main, /mountSiteThemeControl/);
  assert.match(main, /await renderRoute/);
  assert.match(theme, /raw2d-site-theme/);
  assert.match(theme, /MutationObserver/);
  assert.match(theme, /data-site-theme/);
  assert.match(theme, /prefers-color-scheme: light/);
  assert.match(theme, /#ffffff/);
  assert.match(theme, /#111111/);
});

test("Codex theme tokens cover docs, readme, benchmark, pipeline, and CDN surfaces", () => {
  assert.match(themeCss, /--site-accent: #0169cc/);
  assert.match(themeCss, /--site-background: #111111/);
  assert.match(themeCss, /--site-foreground: #fcfcfc/);
  assert.match(themeCss, /--site-background: #ffffff/);
  assert.match(themeCss, /--site-foreground: #0d0d0d/);
  assert.match(themeCss, /\.doc-page/);
  assert.match(themeCss, /\.readme-page/);
  assert.match(themeCss, /\.visual-test-page/);
  assert.match(visualThemeCss, /\.visual-test-page/);
  assert.match(visualThemeCss, /\.cdn-smoke-page/);
});

test("dynamic docs, readme, and Studio layouts keep a top theme mount", () => {
  assert.match(docsSidebar, /data-site-theme-mount/);
  assert.match(readme, /data-site-theme-mount/);
  assert.match(studioToolbar, /data-site-theme-mount/);
  assert.match(studioMount, /theme\.css/);
  assert.match(studioTheme, /var\(--site-background\)/);
  assert.match(studioTheme, /var\(--site-accent\)/);
});

test("every example page loads the shared persistent theme", () => {
  const htmlPaths = ["examples/index.html"];

  for (const entry of readdirSync("examples", { withFileTypes: true })) {
    const htmlPath = `examples/${entry.name}/index.html`;

    if (entry.isDirectory() && existsSync(htmlPath)) {
      htmlPaths.push(htmlPath);
    }
  }

  assert.equal(htmlPaths.length, 13);
  for (const htmlPath of htmlPaths) {
    assert.match(readFileSync(htmlPath, "utf8"), /shared\/example-theme\.ts/, htmlPath);
  }
  assert.match(viteConfig, /examples\/index\.html/);
  assert.match(viteConfig, /examples\/react-fiber-basic\/index\.html/);
  assert.match(
    viteConfig,
    /"raw2d-mcp": fileURLToPath\(new URL\("\.\/packages\/mcp\/src\/index\.ts"/
  );
  assert.match(
    viteConfig,
    /"raw2d-react": fileURLToPath\(new URL\("\.\/packages\/react\/src\/index\.ts"/
  );
});
