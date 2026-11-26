import type { Meta, StoryObj } from "@storybook/nextjs";
import { OakP } from "@oaknational/oak-components";

import { ConnectorList } from "./ConnectorList";

const meta = {
  title: "components/atoms/ConnectorList",
  component: ConnectorList,
  tags: ["autodocs"],
} satisfies Meta<typeof ConnectorList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ConnectorList>
      <li>
        <OakP>First item</OakP>
      </li>
      <li>
        <OakP>Second item</OakP>
      </li>
      <li>
        <OakP>Third item</OakP>
      </li>
    </ConnectorList>
  ),
};

export const SingleItem: Story = {
  render: () => (
    <ConnectorList>
      <li>
        <OakP>Only item</OakP>
      </li>
    </ConnectorList>
  ),
};
