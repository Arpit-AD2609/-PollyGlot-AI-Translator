import { defineConfig } from "vite";

console.log("✅ Vite config loaded");

export default defineConfig({
    server: {
        proxy: {
            "/api": {
                target: "http://localhost:3001",
                changeOrigin: true
            }
        }
    }
});