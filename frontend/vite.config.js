import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three") || id.includes("@react-three/fiber")) {
            return "vendor-three";
          }
          if (id.includes("node_modules/framer-motion") || id.includes("node_modules/gsap")) {
            return "vendor-motion";
          }
        },
      },
    },
  },
});
