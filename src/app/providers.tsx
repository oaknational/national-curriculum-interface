"use client";
import {
  oakDefaultTheme,
  OakGlobalStyle,
  OakThemeProvider,
} from "@oaknational/oak-components";
import { ReactNode, Suspense } from "react";

import StyledComponentsRegistry from "./styles";

import { LinkClickTracker } from "@/analytics/LinkClickTracker";
import { PostHogPageView } from "@/analytics/PostHogPageView";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <OakThemeProvider theme={oakDefaultTheme}>
        <OakGlobalStyle />
        {process.env.NEXT_PUBLIC_POSTHOG_API_KEY && (
          <>
            <Suspense fallback={null}>
              <PostHogPageView />
            </Suspense>
            <LinkClickTracker />
          </>
        )}
        {children}
      </OakThemeProvider>
    </StyledComponentsRegistry>
  );
}
