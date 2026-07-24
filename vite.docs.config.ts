import { defineConfig } from "vite";

export default defineConfig({
  resolve: {
    alias: {
      raw2d: new URL("./packages/raw2d/src/index.ts", import.meta.url).pathname,
      "raw2d-canvas": new URL("./packages/canvas/src/index.ts", import.meta.url).pathname,
      "raw2d-core": new URL("./packages/core/src/index.ts", import.meta.url).pathname,
      "raw2d-effects": new URL("./packages/effects/src/index.ts", import.meta.url).pathname,
      "raw2d-interaction": new URL("./packages/interaction/src/index.ts", import.meta.url).pathname,
      "raw2d-mcp": new URL("./packages/mcp/src/index.ts", import.meta.url).pathname,
      "raw2d-react": new URL("./packages/react/src/index.ts", import.meta.url).pathname,
      "raw2d-react-fiber": new URL("./packages/react-fiber/src/index.ts", import.meta.url).pathname,
      "raw2d-sprite": new URL("./packages/sprite/src/index.ts", import.meta.url).pathname,
      "raw2d-text": new URL("./packages/text/src/index.ts", import.meta.url).pathname,
      "raw2d-webgl": new URL("./packages/webgl/src/index.ts", import.meta.url).pathname
    }
  },
  build: {
    emptyOutDir: true,
    outDir: "dist",
    rollupOptions: {
      input: [
        new URL("./index.html", import.meta.url).pathname,
        new URL("./examples/index.html", import.meta.url).pathname,
        new URL("./examples/camera-controls/index.html", import.meta.url).pathname,
        new URL("./examples/canvas-basic/index.html", import.meta.url).pathname,
        new URL("./examples/effects-basic/index.html", import.meta.url).pathname,
        new URL("./examples/interaction-basic/index.html", import.meta.url).pathname,
        new URL("./examples/mcp-scene/index.html", import.meta.url).pathname,
        new URL("./examples/react-basic/index.html", import.meta.url).pathname,
        new URL("./examples/react-fiber-basic/index.html", import.meta.url).pathname,
        new URL("./examples/shape-path/index.html", import.meta.url).pathname,
        new URL("./examples/showcase/index.html", import.meta.url).pathname,
        new URL("./examples/sprite-atlas/index.html", import.meta.url).pathname,
        new URL("./examples/text-basic/index.html", import.meta.url).pathname,
        new URL("./examples/webgl-basic/index.html", import.meta.url).pathname
      ]
    }
  }
});
