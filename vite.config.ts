import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import babel from "vite-plugin-babel";

const ReactCompilerConfig = {};

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    process.env.NODE_ENV === "production" &&
      babel({
        include: /\.[jt]sx?$/,
        babelConfig: {
          presets: ["@babel/preset-typescript"],
          plugins: [
            ["babel-plugin-react-compiler", ReactCompilerConfig],
          ],
        },
      }),
  ].filter(Boolean),
  resolve: {
    tsconfigPaths: true,
  },
});
