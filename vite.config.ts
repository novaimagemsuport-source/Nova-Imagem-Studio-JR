import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Cloudflare publica no endereço raiz, por isso a base é "/".
// (O workflow do GitHub Pages define VITE_BASE com o nome do repositório.)
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
});
