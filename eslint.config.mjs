import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.js"],
    extends: [vitest.configs.recommended],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: "Mocks não são permitidos nos testes E2E.",
          doMock: "Mocks não são permitidos nos testes E2E.",
          unmock: "Mocks não são permitidos nos testes E2E.",
          doUnmock: "Mocks não são permitidos nos testes E2E.",
          importMock: "Mocks não são permitidos nos testes E2E.",
          mockObject: "Mocks não são permitidos nos testes E2E.",
          mocked: "Mocks não são permitidos nos testes E2E.",
          fn: "Mocks não são permitidos nos testes E2E.",
          spyOn: "Mocks não são permitidos nos testes E2E.",
          stubGlobal: "Mocks não são permitidos nos testes E2E.",
          stubEnv: "Mocks não são permitidos nos testes E2E.",
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
