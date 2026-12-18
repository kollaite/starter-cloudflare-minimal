import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [cloudflare()],
  server: {
    // PORT is honoured so hosted previews (such as Kollaite's Studio, which sets PORT=3000) can run it.
    port: Number(process.env.PORT) || 5173,
    host: true,
    // The dev server answers on any address, so previews behind a proxy aren't refused.
    allowedHosts: true,
  },
});
