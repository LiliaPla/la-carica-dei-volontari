import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createServer } from "./server";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: false, // Completely disable HMR to prevent eval
    fs: {
      allow: ["./client", "./shared"],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
  },
  build: {
    outDir: "dist/spa",
    sourcemap: false, // Disable all source maps
    minify: mode === "development" ? false : "esbuild",
  },
  esbuild: {
    // Completely disable eval usage
    legalComments: "none",
    keepNames: true,
    target: "esnext",
  },
  define: {
    __DEV__: JSON.stringify(mode === "development"),
    "process.env.NODE_ENV": JSON.stringify(mode),
  },
  plugins: [
    react({
      // Completely disable fast refresh to prevent eval
      //fastRefresh: false,
      devTarget: "esnext",
    }),
    expressPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
      "@server": path.resolve(__dirname, "./server"),
      "@mock": path.resolve(__dirname, "./mock"),
      "@constant": path.resolve(__dirname, "./constant"),
      "@components": path.resolve(__dirname, "./client/components"),
      "@hooks": path.resolve(__dirname, "./client/hooks"),
      "@utils": path.resolve(__dirname, "./client/utils"),
      "@types": path.resolve(__dirname, "./shared/types"),
      "@lib": path.resolve(__dirname, "./client/lib"),
      "@ui": path.resolve(__dirname, "./client/components/ui"),
      "@assets": path.resolve(__dirname, "./client/assets"),
      "@config": path.resolve(__dirname, "./client/config"),
      "@serverUtils": path.resolve(__dirname, "./server/utils"),
      "@serverTypes": path.resolve(__dirname, "./server/types"),
      "@serverConfig": path.resolve(__dirname, "./server/config"),
      "@serverLib": path.resolve(__dirname, "./server/lib"),
      "@serverRoutes": path.resolve(__dirname, "./server/routes"),
    },
  },
  css: {
    devSourcemap: false,
  },
  optimizeDeps: {
    esbuildOptions: {
      target: "esnext",
      define: {
        global: "globalThis",
      },
      supported: {
        "dynamic-import": true,
      },
    },
  },
}));

function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve", // Only apply during development (serve mode)
    configureServer(server) {
      const app = createServer();

      // Add Express app as middleware to Vite dev server
      server.middlewares.use(app);
    },
  };
}
