import type { Meta, StoryObj } from "@storybook/nextjs";
import { OakBox, OakP } from "@oaknational/oak-components";

import Modal, { ModalWrapper } from ".";

const meta = {
  title: "components/molecules/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    baseUrl: "/subjects/computing/by-keystage/ks2",
    children: (
      <OakBox $pa={"spacing-32"}>
        <OakP>Modal content</OakP>
      </OakBox>
    ),
  },
  render: ({ baseUrl, children }) => (
    <ModalWrapper isOpen={true}>
      <Modal baseUrl={baseUrl}>{children}</Modal>
    </ModalWrapper>
  ),
};
