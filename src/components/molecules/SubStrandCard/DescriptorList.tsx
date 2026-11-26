import { OakFlex } from "@oaknational/oak-components";
import styled from "styled-components";

import { ConnectorList } from "@/components/atoms/ConnectorList";
import ContentDescriptorCard from "@/components/molecules/ContentDescriptorCard";
import WordList from "@/components/molecules/WordList";
import type { DescriptorNode } from "@/utils/data";

const UnstyledList = styled(OakFlex)`
  padding: 0;
  margin: 0;
  list-style: none;
`;

type DescriptorLinkProps = {
  baseUrl: string;
  subjectSlug: string;
  /** The id of the sub-strand card: the hash of the modal's URL. */
  subStrandId: string;
};

/**
 * The standard connected list of content descriptors, each followed by its
 * sub-content descriptors. A border separates every card from the one after
 * it, so only the very last card in the list has none.
 */
export function DescriptorList({
  nodes,
  ...linkProps
}: DescriptorLinkProps & { nodes: DescriptorNode[] }) {
  return (
    <UnstyledList as="ul" $flexDirection={"column"}>
      {nodes.map((node, index) => (
        <DescriptorListItem
          key={node.contentDescriptor.slug}
          node={node}
          isLastInList={index === nodes.length - 1}
          {...linkProps}
        />
      ))}
    </UnstyledList>
  );
}

function DescriptorListItem({
  node: { contentDescriptor, subContentDescriptors },
  isLastInList,
  ...linkProps
}: DescriptorLinkProps & { node: DescriptorNode; isLastInList: boolean }) {
  const hasSubContentDescriptors = subContentDescriptors.length > 0;
  // A word list shows its sub-content descriptors inside the card, as a table.
  const isWordList = contentDescriptor.type === "word-list";

  return (
    <OakFlex as="li" $flexDirection={"column"}>
      <ContentDescriptorCard
        {...linkProps}
        pathSegment="content-descriptor"
        descriptor={contentDescriptor}
        showBorderBottom={!isLastInList || hasSubContentDescriptors}
        wordList={
          isWordList && (
            <WordList subContentDescriptors={subContentDescriptors} />
          )
        }
      />
      {!isWordList && hasSubContentDescriptors && (
        <ConnectorList $flexDirection={"column"}>
          {subContentDescriptors.map((subContentDescriptor, index) => {
            const isLastSub = index === subContentDescriptors.length - 1;
            return (
              <OakFlex as="li" key={subContentDescriptor._id}>
                <ContentDescriptorCard
                  {...linkProps}
                  pathSegment="sub-content-descriptor"
                  descriptor={subContentDescriptor}
                  showBorderBottom={!isLastInList || !isLastSub}
                />
              </OakFlex>
            );
          })}
        </ConnectorList>
      )}
    </OakFlex>
  );
}
