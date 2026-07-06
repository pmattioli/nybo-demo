import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite builds the client into public/, which server.js serves statically.
// In dev, Vite serves the app and proxies /api to the Express server on :3000.
export default defineConfig({
  plugins: [react()],
  // We build into public/, so disable Vite's own static-copy publicDir to avoid overlap.
  publicDir: false,
  build: {
    outDir: "public",
    emptyOutDir: true,
  },
  server: {
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
