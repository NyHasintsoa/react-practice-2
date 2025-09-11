import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    tsconfigPaths()
  ],
  server: {
    host: "0.0.0.0",
    port: 3000,
    https: {
      cert: "cert/localhost+2.pem",
      key: "cert/localhost+2-key.pem"
    },
    allowedHosts: [
      "https://127.0.0.1:8000"
    ]
  },
});
