import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isLibrary = mode === "library";

  if (isLibrary) {
    return {
      plugins: [react()],
      build: {
        lib: {
          entry: resolve(__dirname, "src/index.ts"),
          name: "NToast",
          formats: ["es", "cjs"],
          fileName: (format) => `index.${format === "es" ? "mjs" : "cjs"}`,
        },
        rollupOptions: {
          external: [
            "react",
            "react-dom",
            "react/jsx-runtime",
            "framer-motion",
            "lucide-react",
            "clsx",
            "tailwind-merge",
          ],
          output: {
            globals: {
              react: "React",
              "react-dom": "ReactDOM",
              "react/jsx-runtime": "react/jsx-runtime",
              "framer-motion": "framerMotion",
              "lucide-react": "lucideReact",
              clsx: "clsx",
              "tailwind-merge": "tailwindMerge",
            },
          },
        },
        outDir: "dist",
        emptyOutDir: false,
      },
    };
  }

  // Development mode - use original config
  return {
    plugins: [react(), tailwindcss()],
  };
});
