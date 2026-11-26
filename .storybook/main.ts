import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/nextjs";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: "@storybook/nextjs",
  env: (config) => ({
    ...config,
    NEXT_PUBLIC_OAK_ASSETS_HOST: process.env.NEXT_PUBLIC_OAK_ASSETS_HOST ?? "",
    NEXT_PUBLIC_OAK_ASSETS_PATH: process.env.NEXT_PUBLIC_OAK_ASSETS_PATH ?? "",
  }),
  docs: {},
  typescript: {
    reactDocgen: "react-docgen-typescript",
  },
  webpackFinal: async (config) => {
    // `server-only` throws in the browser; stories render server modules
    // (e.g. MathJax) directly, so resolve it to its no-op build.
    config.resolve ??= {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "server-only": fileURLToPath(
        new URL("../node_modules/server-only/empty.js", import.meta.url),
      ),
    };
    return config;
  },
};

export default config;
