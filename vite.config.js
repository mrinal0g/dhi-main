import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import sitemap from "vite-plugin-sitemap";

export default defineConfig({
  plugins: [
    react(),
    sitemap({
      hostname: "https://dhicoreitservices.com",
      dynamicRoutes: [
        "/about",
        "/courses",
        "/founders",
        "/success",
        "/contact",
      ],
      changefreq: "weekly",
      priority: 0.8,
    }),
  ],
  build: {
    sourcemap: false,
  },
});
