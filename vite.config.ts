import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Caminho base = nome do repositório no GitHub Pages:
// https://novaimagemsuport-source.github.io/NOVAIMAGEM/
export default defineConfig({
  base: "/Nova-Imagem-Studio-JR/",
  plugins: [react()],
});
