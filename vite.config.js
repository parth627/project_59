import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative asset URLs, so the build works at https://<user>.github.io/<repo>/ (or any sub-path) unchanged.
  base: "./",
  plugins: [react()],
  test: {
    include: ["tests/**/*.test.js"],
  },
});
