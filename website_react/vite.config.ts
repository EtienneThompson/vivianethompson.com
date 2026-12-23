import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 7070 },
  build: {
    rollupOptions: {
      // The home page, plus the tool pages at /extra-mortgage-payment/ and /rmd-calculator/
      input: {
        main: "index.html",
        extraPayment: "extra-mortgage-payment/index.html",
        rmd: "rmd-calculator/index.html",
      },
    },
  },
});
