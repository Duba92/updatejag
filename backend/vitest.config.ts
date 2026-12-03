import { defineConfig, type Plugin } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

function resolveFromBackendNodeModules(): Plugin {
  const backendAnchor = path.resolve(__dirname, "package.json");
  return {
    name: "resolve-from-backend-node-modules",
    enforce: "pre",
    resolveId(source, importer) {
      if (
        importer &&
        !source.startsWith(".") &&
        !source.startsWith("/") &&
        !source.startsWith("@/") &&
        !source.startsWith("@backend/") &&
        !source.startsWith("node:") &&
        !source.startsWith("\0")
      ) {
        return this.resolve(source, backendAnchor, { skipSelf: true });
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [resolveFromBackendNodeModules(), react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["../frontend/src/test/setup.ts"],
    include: ["../frontend/src/**/*.{test,spec}.{ts,tsx}", "src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: {
      "@backend": path.resolve(__dirname, "./src"),
      "@": path.resolve(__dirname, "../frontend/src"),
    },
  },
  server: { fs: { allow: [path.resolve(__dirname, "..")] } },
});
