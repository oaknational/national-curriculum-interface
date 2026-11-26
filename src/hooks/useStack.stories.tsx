import type { Meta, StoryObj } from "@storybook/nextjs";
import { useRef, useState } from "react";
import { OakBox, OakLink } from "@oaknational/oak-components";

import useStack from "./useStack";

const meta = {
  title: "components/hooks/useStack",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        story:
          "Returns the top offset of each element in a stack as they resize. Useful for positioning elements that resize as they become sticky. Use the Default tab on the left to allow the sticky behaviour to work as expected.",
      },
    },
  },
  decorators: [
    (Story) => {
      // Storybook hides overflow, which breaks sticky positioning.
      document.documentElement.style.overflow = "visible";
      document.body.style.overflow = "visible";
      return (
        <div
          style={{
            minHeight: "200vh",
            overflow: "visible",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
} satisfies Meta<typeof useStack>;

export default meta;
type Story = StoryObj<typeof meta>;

// Just some test content that can change its height to test the stack behavior of the hook
function ChangeableContent({ text, count }: { text: string; count: number[] }) {
  const [index, setIndex] = useState(0);
  const onChange = () => {
    setIndex((index + 1) % count.length);
  };
  return (
    <OakBox>
      {Array(count[index]).fill(`${text} `)}
      <OakLink onClick={onChange}>Change</OakLink>
    </OakBox>
  );
}

function Repeater({ text, count }: { text: string; count: number }) {
  return <OakBox>{Array(count).fill(`${text} `)}</OakBox>;
}

export const Default: Story = {
  render: () => {
    const stick1Ref = useRef<HTMLDivElement>(null);
    const stick2Ref = useRef<HTMLDivElement>(null);
    const [, sticky2Top] = useStack([stick1Ref, stick2Ref]);

    return (
      <OakBox>
        {/* The first sticky element */}
        <OakBox
          ref={stick1Ref}
          $pa="spacing-12"
          $background={"bg-neutral"}
          $position={"sticky"}
          $top="spacing-0"
          $zIndex={"fixed-header"}
        >
          <ChangeableContent text="Title" count={[1, 10, 30]} />
        </OakBox>
        {/* The non-sticky element */}
        <OakBox $pa="spacing-12" $background={"bg-neutral"}>
          <Repeater text="Description" count={15} />
        </OakBox>
        {/* The second sticky element */}
        <OakBox
          ref={stick2Ref}
          $position="sticky"
          style={{ top: sticky2Top }}
          $zIndex={"fixed-header"}
          $background="bg-neutral"
        >
          <OakBox
            $pa="spacing-12"
            $background={"bg-inverted"}
            $color={"text-inverted"}
          >
            Second sticky region
          </OakBox>
        </OakBox>
        {/* The content that will scroll */}
        <OakBox
          $minHeight={"spacing-1360"}
          $background={"bg-decorative1-main"}
          $zIndex={2}
          $pa={"spacing-12"}
        >
          <Repeater
            text="Some example text to show off this component."
            count={100}
          />
        </OakBox>
      </OakBox>
    );
  },
};
