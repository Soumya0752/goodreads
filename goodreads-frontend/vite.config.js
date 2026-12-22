import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite is the tool that runs our React app in the browser (npm run dev)
export default defineConfig({
  plugins: [react()],
});
