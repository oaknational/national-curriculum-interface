import { StoryObj, Meta } from "@storybook/nextjs";

import PortableTextDefault from "./";

import { stemToPortableText } from "@/utils/portableText";
import { collectMathHtml } from "@/utils/portableText.server";

const meta: Meta<typeof PortableTextDefault> = {
  component: PortableTextDefault,
  title: "components/atoms/PortableTextDefault",
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof PortableTextDefault>;

export const WithLink: Story = {
  render: function WithLinkStory() {
    const value = stemToPortableText('click <a href="example.com">here</a>');
    return <PortableTextDefault value={value} />;
  },
};

const mathsText =
  "Which multiplier would match coefficients for either $$x$$ or $$y$$ for equations 1) $$5x + 4y = -13$$ and 2) $$10x + 2y = -44$$:";

export const WithMaths: Story = {
  loaders: [async () => ({ mathHtml: await collectMathHtml([mathsText]) })],
  render: function WithMathsStory(_args, { loaded }) {
    const value = stemToPortableText(mathsText, loaded.mathHtml);
    return <PortableTextDefault value={value} />;
  },
};
