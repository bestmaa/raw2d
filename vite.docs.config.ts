import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      raw2d: fileURLToPath(new URL("./packages/raw2d/src/index.ts", import.meta.url)),
      "raw2d-canvas": fileURLToPath(new URL("./packages/canvas/src/index.ts", import.meta.url)),
      "raw2d-core": fileURLToPath(new URL("./packages/core/src/index.ts", import.meta.url)),
      "raw2d-effects": fileURLToPath(new URL("./packages/effects/src/index.ts", import.meta.url)),
      "raw2d-interaction": fileURLToPath(new URL("./packages/interaction/src/index.ts", import.meta.url)),
      "raw2d-mcp": fileURLToPath(new URL("./packages/mcp/src/index.ts", import.meta.url)),
      "raw2d-react": fileURLToPath(new URL("./packages/react/src/index.ts", import.meta.url)),
      "raw2d-react-fiber": fileURLToPath(new URL("./packages/react-fiber/src/index.ts", import.meta.url)),
      "raw2d-sprite": fileURLToPath(new URL("./packages/sprite/src/index.ts", import.meta.url)),
      "raw2d-text": fileURLToPath(new URL("./packages/text/src/index.ts", import.meta.url)),
      "raw2d-webgl": fileURLToPath(new URL("./packages/webgl/src/index.ts", import.meta.url))
    }
  },
  build: {
    emptyOutDir: true,
    outDir: "dist",
    rollupOptions: {
      input: [
        fileURLToPath(new URL("./index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/camera-controls/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/canvas-basic/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/effects-basic/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/interaction-basic/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/mcp-scene/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/react-basic/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/react-fiber-basic/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/shape-path/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/showcase/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/sprite-atlas/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/text-basic/index.html", import.meta.url)),
        fileURLToPath(new URL("./examples/webgl-basic/index.html", import.meta.url))
      ]
    }
  }
});
