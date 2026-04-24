// vite.config.ts
import { defineConfig } from "file:///D:/My%20data/Japan/AI_and_Full%20stack/my-code-garden/node_modules/vite/dist/node/index.js";
import react from "file:///D:/My%20data/Japan/AI_and_Full%20stack/my-code-garden/node_modules/@vitejs/plugin-react-swc/index.js";
import { componentTagger } from "file:///D:/My%20data/Japan/AI_and_Full%20stack/my-code-garden/node_modules/lovable-tagger/dist/index.js";
import path from "node:path";
var __vite_injected_original_dirname = "D:\\My data\\Japan\\AI_and_Full stack\\my-code-garden";
var vite_config_default = defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: { overlay: false }
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: { "@": path.resolve(__vite_injected_original_dirname, "./src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
      "@tanstack/react-router"
    ]
  },
  build: {
    // Raise the warning threshold — large images are expected
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Split vendor code into separate cacheable chunks
        manualChunks(id) {
          if (id.includes("node_modules/framer-motion")) return "vendor-framer";
          if (id.includes("node_modules/react-dom")) return "vendor-react-dom";
          if (id.includes("node_modules/@radix-ui")) return "vendor-radix";
          if (id.includes("node_modules/lucide-react")) return "vendor-lucide";
          if (id.includes("node_modules/")) return "vendor";
        },
        // Keep asset filenames hashed for long-term caching
        assetFileNames: "assets/[name]-[hash][extname]",
        chunkFileNames: "js/[name]-[hash].js",
        entryFileNames: "js/[name]-[hash].js"
      }
    },
    // Minify with esbuild (default, fastest)
    minify: "esbuild",
    // Generate source maps only in dev
    sourcemap: mode === "development",
    // Target modern browsers — smaller output
    target: "es2020"
  },
  // Optimise deps pre-bundling
  optimizeDeps: {
    include: ["react", "react-dom", "framer-motion", "lucide-react"]
  }
}));
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxNeSBkYXRhXFxcXEphcGFuXFxcXEFJX2FuZF9GdWxsIHN0YWNrXFxcXG15LWNvZGUtZ2FyZGVuXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxNeSBkYXRhXFxcXEphcGFuXFxcXEFJX2FuZF9GdWxsIHN0YWNrXFxcXG15LWNvZGUtZ2FyZGVuXFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9NeSUyMGRhdGEvSmFwYW4vQUlfYW5kX0Z1bGwlMjBzdGFjay9teS1jb2RlLWdhcmRlbi92aXRlLmNvbmZpZy50c1wiO2ltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gXCJ2aXRlXCI7XHJcbmltcG9ydCByZWFjdCBmcm9tIFwiQHZpdGVqcy9wbHVnaW4tcmVhY3Qtc3djXCI7XHJcbmltcG9ydCB7IGNvbXBvbmVudFRhZ2dlciB9IGZyb20gXCJsb3ZhYmxlLXRhZ2dlclwiO1xyXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoKHsgbW9kZSB9KSA9PiAoe1xyXG4gIHNlcnZlcjoge1xyXG4gICAgaG9zdDogXCI6OlwiLFxyXG4gICAgcG9ydDogODA4MCxcclxuICAgIGhtcjogeyBvdmVybGF5OiBmYWxzZSB9LFxyXG4gIH0sXHJcblxyXG4gIHBsdWdpbnM6IFtyZWFjdCgpLCBtb2RlID09PSBcImRldmVsb3BtZW50XCIgJiYgY29tcG9uZW50VGFnZ2VyKCldLmZpbHRlcihCb29sZWFuKSxcclxuXHJcbiAgcmVzb2x2ZToge1xyXG4gICAgYWxpYXM6IHsgXCJAXCI6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsIFwiLi9zcmNcIikgfSxcclxuICAgIGRlZHVwZTogW1xyXG4gICAgICBcInJlYWN0XCIsXHJcbiAgICAgIFwicmVhY3QtZG9tXCIsXHJcbiAgICAgIFwicmVhY3QvanN4LXJ1bnRpbWVcIixcclxuICAgICAgXCJyZWFjdC9qc3gtZGV2LXJ1bnRpbWVcIixcclxuICAgICAgXCJAdGFuc3RhY2svcmVhY3QtcXVlcnlcIixcclxuICAgICAgXCJAdGFuc3RhY2svcXVlcnktY29yZVwiLFxyXG4gICAgICBcIkB0YW5zdGFjay9yZWFjdC1yb3V0ZXJcIixcclxuICAgIF0sXHJcbiAgfSxcclxuXHJcbiAgYnVpbGQ6IHtcclxuICAgIC8vIFJhaXNlIHRoZSB3YXJuaW5nIHRocmVzaG9sZCBcdTIwMTQgbGFyZ2UgaW1hZ2VzIGFyZSBleHBlY3RlZFxyXG4gICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiA2MDAsXHJcblxyXG4gICAgcm9sbHVwT3B0aW9uczoge1xyXG4gICAgICBvdXRwdXQ6IHtcclxuICAgICAgICAvLyBTcGxpdCB2ZW5kb3IgY29kZSBpbnRvIHNlcGFyYXRlIGNhY2hlYWJsZSBjaHVua3NcclxuICAgICAgICBtYW51YWxDaHVua3MoaWQpIHtcclxuICAgICAgICAgIGlmIChpZC5pbmNsdWRlcyhcIm5vZGVfbW9kdWxlcy9mcmFtZXItbW90aW9uXCIpKSAgcmV0dXJuIFwidmVuZG9yLWZyYW1lclwiO1xyXG4gICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKFwibm9kZV9tb2R1bGVzL3JlYWN0LWRvbVwiKSkgICAgICByZXR1cm4gXCJ2ZW5kb3ItcmVhY3QtZG9tXCI7XHJcbiAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoXCJub2RlX21vZHVsZXMvQHJhZGl4LXVpXCIpKSAgICAgIHJldHVybiBcInZlbmRvci1yYWRpeFwiO1xyXG4gICAgICAgICAgaWYgKGlkLmluY2x1ZGVzKFwibm9kZV9tb2R1bGVzL2x1Y2lkZS1yZWFjdFwiKSkgICByZXR1cm4gXCJ2ZW5kb3ItbHVjaWRlXCI7XHJcbiAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoXCJub2RlX21vZHVsZXMvXCIpKSAgICAgICAgICAgICAgIHJldHVybiBcInZlbmRvclwiO1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAgLy8gS2VlcCBhc3NldCBmaWxlbmFtZXMgaGFzaGVkIGZvciBsb25nLXRlcm0gY2FjaGluZ1xyXG4gICAgICAgIGFzc2V0RmlsZU5hbWVzOiBcImFzc2V0cy9bbmFtZV0tW2hhc2hdW2V4dG5hbWVdXCIsXHJcbiAgICAgICAgY2h1bmtGaWxlTmFtZXM6IFwianMvW25hbWVdLVtoYXNoXS5qc1wiLFxyXG4gICAgICAgIGVudHJ5RmlsZU5hbWVzOiBcImpzL1tuYW1lXS1baGFzaF0uanNcIixcclxuICAgICAgfSxcclxuICAgIH0sXHJcblxyXG4gICAgLy8gTWluaWZ5IHdpdGggZXNidWlsZCAoZGVmYXVsdCwgZmFzdGVzdClcclxuICAgIG1pbmlmeTogXCJlc2J1aWxkXCIsXHJcblxyXG4gICAgLy8gR2VuZXJhdGUgc291cmNlIG1hcHMgb25seSBpbiBkZXZcclxuICAgIHNvdXJjZW1hcDogbW9kZSA9PT0gXCJkZXZlbG9wbWVudFwiLFxyXG5cclxuICAgIC8vIFRhcmdldCBtb2Rlcm4gYnJvd3NlcnMgXHUyMDE0IHNtYWxsZXIgb3V0cHV0XHJcbiAgICB0YXJnZXQ6IFwiZXMyMDIwXCIsXHJcbiAgfSxcclxuXHJcbiAgLy8gT3B0aW1pc2UgZGVwcyBwcmUtYnVuZGxpbmdcclxuICBvcHRpbWl6ZURlcHM6IHtcclxuICAgIGluY2x1ZGU6IFtcInJlYWN0XCIsIFwicmVhY3QtZG9tXCIsIFwiZnJhbWVyLW1vdGlvblwiLCBcImx1Y2lkZS1yZWFjdFwiXSxcclxuICB9LFxyXG59KSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBbVYsU0FBUyxvQkFBb0I7QUFDaFgsT0FBTyxXQUFXO0FBQ2xCLFNBQVMsdUJBQXVCO0FBQ2hDLE9BQU8sVUFBVTtBQUhqQixJQUFNLG1DQUFtQztBQUt6QyxJQUFPLHNCQUFRLGFBQWEsQ0FBQyxFQUFFLEtBQUssT0FBTztBQUFBLEVBQ3pDLFFBQVE7QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLE1BQU07QUFBQSxJQUNOLEtBQUssRUFBRSxTQUFTLE1BQU07QUFBQSxFQUN4QjtBQUFBLEVBRUEsU0FBUyxDQUFDLE1BQU0sR0FBRyxTQUFTLGlCQUFpQixnQkFBZ0IsQ0FBQyxFQUFFLE9BQU8sT0FBTztBQUFBLEVBRTlFLFNBQVM7QUFBQSxJQUNQLE9BQU8sRUFBRSxLQUFLLEtBQUssUUFBUSxrQ0FBVyxPQUFPLEVBQUU7QUFBQSxJQUMvQyxRQUFRO0FBQUEsTUFDTjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFFQSxPQUFPO0FBQUE7QUFBQSxJQUVMLHVCQUF1QjtBQUFBLElBRXZCLGVBQWU7QUFBQSxNQUNiLFFBQVE7QUFBQTtBQUFBLFFBRU4sYUFBYSxJQUFJO0FBQ2YsY0FBSSxHQUFHLFNBQVMsNEJBQTRCLEVBQUksUUFBTztBQUN2RCxjQUFJLEdBQUcsU0FBUyx3QkFBd0IsRUFBUSxRQUFPO0FBQ3ZELGNBQUksR0FBRyxTQUFTLHdCQUF3QixFQUFRLFFBQU87QUFDdkQsY0FBSSxHQUFHLFNBQVMsMkJBQTJCLEVBQUssUUFBTztBQUN2RCxjQUFJLEdBQUcsU0FBUyxlQUFlLEVBQWlCLFFBQU87QUFBQSxRQUN6RDtBQUFBO0FBQUEsUUFFQSxnQkFBZ0I7QUFBQSxRQUNoQixnQkFBZ0I7QUFBQSxRQUNoQixnQkFBZ0I7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFBQTtBQUFBLElBR0EsUUFBUTtBQUFBO0FBQUEsSUFHUixXQUFXLFNBQVM7QUFBQTtBQUFBLElBR3BCLFFBQVE7QUFBQSxFQUNWO0FBQUE7QUFBQSxFQUdBLGNBQWM7QUFBQSxJQUNaLFNBQVMsQ0FBQyxTQUFTLGFBQWEsaUJBQWlCLGNBQWM7QUFBQSxFQUNqRTtBQUNGLEVBQUU7IiwKICAibmFtZXMiOiBbXQp9Cg==
