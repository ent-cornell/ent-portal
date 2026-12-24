import { defineConfig } from "vite";
import { configDefaults } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // The API (`npm run dev:api`) and the site's photos answer on the portal's own origin in
    // development, as the rewrites in vercel.json do in production.
    proxy: {
      "/api/portal": "http://localhost:3001",
      "^/(images|studentbusinesses|ventures|headshots(-[a-z]+[0-9]{4})?)/.+\\..+": {
        target: "https://www.entcornell.com",
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
    // The server has its own tests, in node and on Postgres (npm run test:server).
    exclude: [...configDefaults.exclude, "server/**"],
  },
});
