import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["jsdoc", "oxc", "react", "typescript", "unicorn", "vitest"],
  categories: {
    correctness: "error",
    suspicious: "error",
  },
  rules: {
    "react/react-in-jsx-scope": "off",
  },
  options: {
    denyWarnings: true,
    typeAware: true,
    typeCheck: true,
  },
});
