import { mountHomeDemo } from "./HomeDemo";
import { mountHomeTheme } from "./HomeTheme";

export function renderHomePage(root: HTMLElement): void {
  document.title = "Raw2D — Transparent, modular 2D rendering";
  root.innerHTML = `
    <main class="home-page">
      <header class="home-header">
        <a class="home-brand" href="/" aria-label="Raw2D home"><span>R2</span>Raw2D</a>
        <nav class="home-nav" aria-label="Raw2D links">
          <a href="/doc">Docs</a><a href="/examples/">Examples</a><a href="/benchmark">Benchmarks</a><a href="/examples/webgl-pipeline">Pipeline</a>
        </nav>
        <div class="home-header-actions">
          <div class="home-theme-switch" role="group" aria-label="Color theme">
            <button type="button" data-home-theme="dark" aria-pressed="false">Dark</button>
            <button type="button" data-home-theme="light" aria-pressed="false">Light</button>
          </div>
          <a class="home-header-cta" href="/studio">Open Studio <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section class="home-hero">
        <div class="home-hero-copy">
          <p class="home-eyebrow"><span></span>Canvas-first · WebGL2-ready · TypeScript</p>
          <h1>Build 2D with the<br><em>pipeline in your hands.</em></h1>
          <p class="home-lede">A low-level, modular engine for developers who want a readable scene graph, explicit renderers, and code they can actually debug.</p>
          <div class="home-actions">
            <a class="home-primary" href="/studio">Create in Studio <span>→</span></a>
            <a class="home-secondary" href="/doc">Read the practical guide</a>
          </div>
          <button class="home-install" type="button" data-copy-install aria-label="Copy npm install raw2d">
            <span>$</span><code>npm install raw2d</code><small data-install-status aria-live="polite">Copy</small>
          </button>
        </div>

        <div class="home-demo" aria-label="Interactive Raw2D text alignment demo">
          <div class="home-demo-bar"><span><i></i><i></i><i></i></span><strong>scene.ts</strong><small>Canvas 2D</small></div>
          <canvas data-home-canvas aria-label="Raw2D scene preview"></canvas>
          <div class="home-align-tools" aria-label="Text alignment">
            <span>Text align</span>
            <button type="button" data-home-align="left" aria-pressed="false">Left</button>
            <button type="button" data-home-align="center" aria-pressed="false">Center</button>
            <button type="button" data-home-align="right" aria-pressed="false">Right</button>
          </div>
        </div>
      </section>

      <section class="home-proof" aria-label="Raw2D product strengths">
        <article><span>01</span><h2>Transparent by design</h2><p>Scene → RenderList → Renderer. Every step stays visible and debuggable.</p></article>
        <article><span>02</span><h2>Modular like LEGO</h2><p>Install only core, canvas, text, sprite, interaction, effects, or React.</p></article>
        <article><span>03</span><h2>Two real renderers</h2><p>Start simple with Canvas. Switch to batch-first WebGL2 when the scene grows.</p></article>
      </section>

      <section class="home-workflow">
        <div>
          <p class="home-eyebrow">Visual when you want it. Code when you need it.</p>
          <h2>Studio is not a black box.</h2>
          <p>Draw, move, resize, align, group, and export. Save JSON to reopen the design, or download runnable TypeScript you own.</p>
          <a href="/studio">Launch the editor <span>→</span></a>
        </div>
        <pre><span>text2d · selected</span><code data-home-code></code></pre>
      </section>

      <section class="home-packages">
        <p>One engine, explicit pieces.</p>
        <div><code>raw2d-core</code><code>raw2d-canvas</code><code>raw2d-webgl</code><code>raw2d-text</code><code>raw2d-react</code><code>raw2d-interaction</code></div>
      </section>

      <footer class="home-footer"><a class="home-brand" href="/"><span>R2</span>Raw2D</a><p>Low-level 2D rendering. Clear enough to learn. Open enough to extend.</p><a href="/doc">Start building →</a></footer>
    </main>
  `;
  const updateDemoTheme = mountHomeDemo(root);
  mountHomeTheme(root, updateDemoTheme);
}
