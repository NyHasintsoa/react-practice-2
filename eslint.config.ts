import { defineConfig } from 'eslint/config';
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import eslint from '@eslint/js';

export default defineConfig({
  ignores: [
    '.react-router',
    'node_modules',
    'dist',
    'build',
  ],
  extends: [
    js.configs.recommended,
    eslint.configs.recommended,
    tseslint.configs.strict,
  ],
  files: ["**/*.{ts,tsx}"],
  plugins: {
    "react-hooks": reactHooks,
    "react-refresh": reactRefresh,
  },
  rules: {
    ...reactHooks.configs.recommended.rules,
    "react-refresh/only-export-components": [
      "warn",
      { allowConstantExport: true },
    ],
  },
});