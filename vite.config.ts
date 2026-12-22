import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  server: {
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          var p = id.replace(/\\/g, "/");
          if (p.indexOf("node_modules") !== -1) {
            if (p.indexOf("react-router") !== -1) return "router";
            if (p.indexOf("react-dom") !== -1 || p.indexOf("/react/") !== -1) return "react-vendor";
            return "vendor";
          }
          if (p.indexOf("/data/cards") !== -1) return "data-cards";
        },
      },
    },
  },
});
