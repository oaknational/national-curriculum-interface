import type { Meta, StoryObj } from "@storybook/nextjs";

import { PolicySection } from "./PolicySection";
import { PolicyParagraph } from "./PolicyParagraph";
import { PolicySubheading } from "./PolicySubheading";
import { PolicyList } from "./PolicyList";

const meta = {
  title: "components/atoms/Policies/PolicySection",
  component: PolicySection,
  tags: ["autodocs"],
  parameters: {},
  args: {
    id: "what-cookies-we-use",
    children: (
      <>
        <PolicySubheading id="what-cookies-we-use-heading">
          What cookies we use
        </PolicySubheading>
        <PolicyParagraph>
          We use a small number of cookies to make the site work and to
          understand how it is used.
        </PolicyParagraph>
        <PolicyList
          aria-labelledby="what-cookies-we-use-heading"
          items={[
            "Strictly necessary cookies keep the site working.",
            "Statistics cookies help us understand how the site is used.",
          ]}
        />
      </>
    ),
  },
} satisfies Meta<typeof PolicySection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
