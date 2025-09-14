import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import eslint from "@eslint/js";

export default defineConfig(
  [globalIgnores([".react-router/*", "node_modules/*", "dist/*", "build/*"])],
  {
    extends: [
      js.configs.recommended,
      eslint.configs.recommended,
      tseslint.configs.strict,
    ],
    files: ["**/*.{ts,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
    },
  },
);
