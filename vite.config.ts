import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tauri 期望前端 dev server 跑在固定端口 1420，并把构建产物输出到 dist/
export default defineConfig({
  plugins: [react()],
  // 防止 vite 清屏遮挡 Rust 编译错误
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
  },
  build: {
    outDir: "dist",
    target: "es2022",
  },
});
