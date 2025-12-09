import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/product": {
        target: "http://localhost:3090", // 🔥 백엔드 주소
        changeOrigin: true,
      },
      // 필요하면 나중에 다른 API도 여기 추가 가능
      // "/cart": { target: "http://localhost:3090", changeOrigin: true },
      // "/purchase": { target: "http://localhost:3090", changeOrigin: true },
    },
  },
});
