import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { componentTagger } from "lovable-tagger";
import path from "node:path";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: { overlay: false },
  },

  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),

  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
      "@tanstack/react-router",
    ],
  },

  build: {
    // Raise the warning threshold — large images are expected
    chunkSizeWarningLimit: 600,

    rollupOptions: {
      output: {
        // Split vendor code into separate cacheable chunks
        manualChunks(id) {
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/scheduler/") ||
            id.includes("node_modules/react/jsx-runtime") ||
            id.includes("node_modules/react/jsx-dev-runtime")
          ) return "vendor-react";
          if (id.includes("node_modules/framer-motion")) return "vendor-framer";
          if (id.includes("node_modules/@radix-ui"))     return "vendor-radix";
          if (id.includes("node_modules/lucide-react"))  return "vendor-lucide";
          if (id.includes("node_modules/"))              return "vendor";
        },
        // Keep asset filenames hashed for long-term caching
        assetFileNames: "assets/[name]-[hash][extname]",
        chunkFileNames: "js/[name]-[hash].js",
        entryFileNames: "js/[name]-[hash].js",
      },
    },

    // Minify with esbuild (default, fastest)
    minify: "esbuild",

    // Generate source maps only in dev
    sourcemap: mode === "development",

    // Target modern browsers — smaller output
    target: "es2020",
  },

  // Optimise deps pre-bundling
  optimizeDeps: {
    include: ["react", "react-dom", "framer-motion", "lucide-react"],
  },
}));
