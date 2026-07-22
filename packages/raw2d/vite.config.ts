import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  build: {
    emptyOutDir: false,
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
