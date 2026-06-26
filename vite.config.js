import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// vite config — tells Vite to use the React plugin
export default defineConfig({
  plugins: [react()],
});
