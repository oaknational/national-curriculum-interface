import type { Meta, StoryObj } from "@storybook/nextjs";

import MainWrapper from ".";

import { CookieConsentProvider } from "@/context/CookieConsent";

const meta = {
  title: "components/templates/MainWrapper",
  component: MainWrapper,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <CookieConsentProvider>
        <Story />
      </CookieConsentProvider>
    ),
  ],
  args: {
    topNav: (
      <nav aria-label="Primary navigation">
        <span>Home</span>
      </nav>
    ),
    children: <p style={{ padding: "2rem" }}>Main page content</p>,
  },
} satisfies Meta<typeof MainWrapper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  globals: { viewport: { value: "desktop" } },
};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile2" } },
};
