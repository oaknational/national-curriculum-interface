"use client";

import {
  oakDefaultTheme,
  OakGlobalStyle,
  OakThemeProvider,
} from "@oaknational/oak-components";
import { Lexend } from "next/font/google";

import ErrorPage from "./error";
import StyledComponentsRegistry from "./styles";

const lexend = Lexend({ subsets: ["latin"] });

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

// global-error replaces the root layout, so the app's providers aren't mounted
// and the Oak theme has to be set up here
export function GlobalErrorContent(props: GlobalErrorProps) {
  return (
    <StyledComponentsRegistry>
      <OakThemeProvider theme={oakDefaultTheme}>
        <OakGlobalStyle />
        <ErrorPage {...props} />
      </OakThemeProvider>
    </StyledComponentsRegistry>
  );
}

export default function GlobalError(props: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className={lexend.className}>
        <GlobalErrorContent {...props} />
      </body>
    </html>
  );
}
