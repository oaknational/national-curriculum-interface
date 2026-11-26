"use client";

import {
  OakBox,
  OakFlex,
  OakHeading,
  OakMaxWidth,
  OakP,
  OakSecondaryButton,
} from "@oaknational/oak-components";
import { useEffect } from "react";

import { captureException, track } from "@/analytics/track";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    captureException(
      error,
      error.digest ? { digest: error.digest } : undefined,
    );
  }, [error]);

  return (
    <OakBox>
      <OakMaxWidth>
        <OakFlex
          $flexDirection="column"
          $maxWidth="spacing-640"
          $gap="spacing-16"
          $ph="spacing-24"
          $pv="spacing-80"
        >
          <OakHeading tag="h1" $font="heading-1">
            Something went wrong
          </OakHeading>
          <OakP>We could not load this page. Please try again.</OakP>
          <OakSecondaryButton
            onClick={() => {
              track(
                "error_retry_selected",
                error.digest ? { digest: error.digest } : {},
              );
              reset();
            }}
          >
            Try again
          </OakSecondaryButton>
        </OakFlex>
      </OakMaxWidth>
    </OakBox>
  );
}
