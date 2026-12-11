import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/@mui/") || id.includes("/node_modules/@emotion/")) return "ui";
          if (id.includes("/node_modules/motion")) return "motion";
          if (id.includes("/node_modules/react-router")) return "router";
          if (
            id.includes("/node_modules/@reduxjs/") ||
            id.includes("/node_modules/redux/") ||
            id.includes("/node_modules/immer/") ||
            id.includes("/node_modules/reselect/")
          ) return "state";
          if (id.includes("/node_modules/react/") || id.includes("/node_modules/react-dom/")) return "react-vendor";
        },
      },
    },
  },
});
