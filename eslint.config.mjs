import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import { fixupPluginRules } from "@eslint/compat";
import browserCompat from "eslint-plugin-compat";
import storybook from "eslint-plugin-storybook";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier";
const importRules = {
  "import/first": "error",
  "import/no-unresolved": "error",
  "import/no-named-as-default": "off",

  "import/order": [
    "error",
    {
      "newlines-between": "always",
      warnOnUnassignedImports: true,
    },
  ],
};

export default defineConfig([
  // nextVitals registers: react, react-hooks, import, jsx-a11y, @next/next
  // nextTs registers: @typescript-eslint
  ...nextVitals,
  ...nextTs,

  // Disable formatting rules that conflict with prettier
  eslintConfigPrettier,

  globalIgnores([
    "**/.next",
    "**/.yalc",
    "**/jest.setup.js",
    "**/.storybook",
    "**/scripts",
    "**/next.config.ts",
    "**/next-env.d.ts",
    "**/node_modules",
    "**/pnpm-lock.yaml",
    "**/public",
    "**/out",
    "**/storybook-static",
    "**/playwright-report/**",
    "**/test-results/**",
    "**/coverage/**",
    "!**/.github",
  ]),

  // compat plugin (not registered by eslint-config-next)
  {
    plugins: {
      compat: fixupPluginRules(browserCompat),
    },
    rules: {
      "compat/compat": "error",
    },
  },

  // Global rule additions (react, react-hooks, import plugins already in nextVitals)
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },

      ecmaVersion: 2020,
    },

    rules: {
      ...importRules,
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",

      "react/self-closing-comp": [
        "error",
        {
          component: true,
          html: true,
        },
      ],
    },
  },

  // TypeScript-specific rules
  {
    files: ["**/*.{ts,tsx}"],

    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          ignoreRestSiblings: true,
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      "@typescript-eslint/no-explicit-any": "error",

      "@typescript-eslint/no-unused-expressions": [
        "error",
        {
          allowShortCircuit: true,
          allowTernary: true,
          allowTaggedTemplates: true,
        },
      ],

      ...importRules,
    },

    settings: {
      "import/parsers": {
        "@typescript-eslint/parser": [".ts", ".tsx"],
      },
      "import/resolver": {
        typescript: {
          project: ["./tsconfig.json"],
          alwaysTryTypes: true,
        },
        node: {
          extensions: [".js", ".jsx", ".ts", ".tsx", ".d.ts", ".svg"],
        },
      },
      polyfills: [],
    },
  },

  {
    files: ["**/*.test.{js,ts,tsx}"],

    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },

  {
    files: ["**/__tests__/**/*", "**/*.{test,spec}.{js,ts,tsx}"],

    rules: {
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/no-unused-expressions": "off",
    },
  },

  ...storybook.configs["flat/recommended"],
  globalIgnores(["**/temp.js", "config/*"]),
]);
