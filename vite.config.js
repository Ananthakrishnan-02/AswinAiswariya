import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site: /REPOSITORY-NAME/
  // Change this to "/" if deploying to username.github.io (root site).
  base: "/wedding-invitation/"
});