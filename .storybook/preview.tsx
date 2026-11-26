import {
  oakDefaultTheme,
  OakGlobalStyle,
  OakThemeProvider,
} from "@oaknational/oak-components";
import type { Preview } from "@storybook/nextjs";
import { Lexend } from "next/font/google";

import "../src/app/globals.css";

const lexend = Lexend({ subsets: ["latin"] });

const preview: Preview = {
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        // 👇 Default options
        dark: { name: "Dark", value: "#333" },
        light: { name: "Light", value: "#F7F9F2" },
        // 👇 Add your own
        "bg-neutral": { name: "bg-neutral", value: "#f2f2f2" },
      },
    },
  },
  decorators: [
    (Story) => (
      <div className={`${lexend}`}>
        <OakThemeProvider theme={oakDefaultTheme}>
          <OakGlobalStyle />
          <Story />
        </OakThemeProvider>
      </div>
    ),
  ],
};

export default preview;
