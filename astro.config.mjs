import { readFile, writeFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Security headers and trailing-slash-safe redirect handling for Vercel.
// The Vercel adapter generates routing in .vercel/output/config.json before
// other integrations' hooks run, so the file exists by the time this runs.
const vercelRoutes = {
  name: "vercel-routes",
  hooks: {
    "astro:build:done": async () => {
      const file = new URL("./.vercel/output/config.json", import.meta.url);
      const config = JSON.parse(await readFile(file, "utf-8"));
      // Astro emits ^/projects$ for the /projects redirect, which misses old
      // /projects/ links with a trailing slash. Match both.
      for (const route of config.routes) {
        if (route.src === "^/projects$") {
          route.src = "^/projects/?$";
        }
      }
      config.routes.unshift({
        src: "^/.*$",
        headers: {
          "x-content-type-options": "nosniff",
          "referrer-policy": "strict-origin-when-cross-origin",
          "permissions-policy":
            "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          "x-frame-options": "DENY",
          "content-security-policy": "frame-ancestors 'none'",
        },
        continue: true,
      });
      await writeFile(file, JSON.stringify(config, null, "\t"));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: "https://fueher.com",
  redirects: {
    "/projects": "/#projects",
  },
  integrations: [
    // The playground is a hidden page, so it stays out of the sitemap.
    sitemap({ filter: (page) => !page.includes("/playground") }),
    vercelRoutes,
  ],
  // Fetch a page once its link scrolls into view, so navigation between the
  // few pages here feels instant. Hover-based prefetch never fires on phones.
  // Astro skips prefetching with Data Saver on or on 2G connections.
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  // Static output: every page is prerendered and served from Vercel's CDN
  // instead of hitting a serverless function on each request. Analytics is
  // injected client-side in BaseLayout, so the adapter option isn't needed
  // (having both double-loads the script).
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});
