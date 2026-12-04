import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // App instalável e que abre offline depois da primeira visita (tudo roda no navegador).
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Stories · Valley Guardians",
        short_name: "VG Stories",
        description: "Monte stories e posts do Instagram da Valley Guardians (Gentebra).",
        lang: "pt-BR",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#f4f1e6",
        theme_color: "#143624",
        icons: [
          { src: "pwa-192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512.png", sizes: "512x512", type: "image/png" },
          { src: "pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Fontes latinas (woff2) entram no cache para o PNG sair certo offline; as outras vêm da rede.
        globPatterns: ["**/*.{js,css,html,png,svg}", "**/*-latin-*.woff2"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
});
