import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env ?? {};

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
    hmr: env.DISABLE_HMR !== "true",
    watch: env.DISABLE_HMR === "true" ? null : {},
  },
});
