import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@assets": path.resolve(import.meta.dirname, "src/assets"),
      "@components": path.resolve(import.meta.dirname, "src/components"),
      "@hooks": path.resolve(import.meta.dirname, "src/hooks"),
      "@layouts": path.resolve(import.meta.dirname, "src/layouts"),
      "@pages": path.resolve(import.meta.dirname, "src/pages"),
      "@services": path.resolve(import.meta.dirname, "src/services"),
      "@utils": path.resolve(import.meta.dirname, "src/utils"),
      "@routes": path.resolve(import.meta.dirname, "src/routes"),
      "@store": path.resolve(import.meta.dirname, "src/store"),
      "@loaders": path.resolve(import.meta.dirname, "src/loaders"),
      "@app": path.resolve(import.meta.dirname, "src/app"),
      "@features": path.resolve(import.meta.dirname, "src/features"),
      "@validations": path.resolve(import.meta.dirname, "src/validations"),
      "@styles": path.resolve(import.meta.dirname, "src/styles"),
      "@themes": path.resolve(import.meta.dirname, "src/themes"),
    },
  },
});
