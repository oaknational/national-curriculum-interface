import type { Meta, StoryObj } from "@storybook/nextjs";
import {
  OakCookieConsent,
  OakFlex,
  OakSmallSecondaryButton,
  OakSpan,
  useCookieConsent,
} from "@oaknational/oak-components";

import { CookieConsentProvider } from "./CookieConsentProvider";

import { COOKIE_CONSENT_KEY } from "@/context/CookieConsent/Constants";

const DebugBar = ({ children }: { children: React.ReactNode }) => {
  const { showBanner } = useCookieConsent();

  const clearCookie = () => {
    globalThis.cookieStore.delete(COOKIE_CONSENT_KEY);
    showBanner();
  };

  return (
    <>
      <OakFlex
        $mb={"spacing-24"}
        $gap={"spacing-8"}
        $alignItems={"center"}
        $pa={"spacing-8"}
        $background={"bg-neutral"}
        $bb={"border-solid-s"}
        $borderColor={"border-neutral-lighter"}
      >
        <OakSpan $font={"body-3"}>Debug Tools:</OakSpan>
        <OakSmallSecondaryButton onClick={clearCookie}>
          Clear consent cookie
        </OakSmallSecondaryButton>
      </OakFlex>
      {children}
    </>
  );
};

const meta = {
  title: "components/context/CookieConsentProvider",
  component: CookieConsentProvider,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Wraps the app in oak-components' cookie consent context. Reads any stored choice from the consent cookie on mount and shows the banner when there is none. PostHog is not initialised in Storybook, so opting in or out has no effect here.",
      },
    },
  },
  args: {
    children: (
      <DebugBar>
        <OakCookieConsent policyURL="/cookie-policy" />
      </DebugBar>
    ),
  },
} satisfies Meta<typeof CookieConsentProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "No consent cookie is stored, so the banner appears on load. Accept, reject or open the settings modal to make a choice.",
      },
    },
  },
};
