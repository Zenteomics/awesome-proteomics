// @ts-check
import { defineConfig, fontProviders } from "astro/config"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import cspHeader from "./integrations/csp-header.mjs"
import markdownReload from "./integrations/markdown-reload.mjs"

// https://astro.build/config
export default defineConfig({
  site: "https://awesome.zenteomics.com",
  trailingSlash: "always",
  // Hash every inline script and style into a per-page CSP meta tag.
  security: { csp: true },
  markdown: { syntaxHighlight: "prism" },
  // Prefetch internal pages on hover so navigation feels instant; no client router.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [sitemap(), cspHeader(), markdownReload()],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
