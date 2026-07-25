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
      "raw2d-react-fiber": fileURLToPath(new URL("./packages/react-fiber/src/index.ts", import.meta.url)),
      "raw2d-sprite": fileURLToPath(new URL("./packages/sprite/src/index.ts", import.meta.url)),
      "raw2d-text": fileURLToPath(new URL("./packages/text/src/index.ts", import.meta.url)),
      "raw2d-webgl": fileURLToPath(new URL("./packages/webgl/src/index.ts", import.meta.url))
    }
  },
  build: {
    lib: {
      entry: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
      name: "Raw2D",
      formats: ["es", "umd"],
      fileName: (format): string => (format === "es" ? "raw2d.js" : "raw2d.umd.cjs")
    },
    rollupOptions: {
      output: {
        exports: "named"
      }
    }
  }
});
