import type { DescriptorNode, DescriptorTree } from "@/utils/data";
import { isChoiceSetDescriptor } from "@/utils/descriptor";

/**
 * A piece of a sub-strand's body: a choice set gets a card of its own, while
 * the standard descriptors between choice sets stay together in one connected
 * list.
 */
export type DescriptorSection =
  | { kind: "choice-set"; node: DescriptorNode }
  | { kind: "list"; nodes: DescriptorNode[] };

export function descriptorSections(
  descriptorTree: DescriptorTree,
): DescriptorSection[] {
  const sections: DescriptorSection[] = [];

  for (const node of descriptorTree) {
    if (isChoiceSetDescriptor(node.contentDescriptor)) {
      sections.push({ kind: "choice-set", node });
      continue;
    }

    const previous = sections.at(-1);
    if (previous?.kind === "list") {
      previous.nodes.push(node);
    } else {
      sections.push({ kind: "list", nodes: [node] });
    }
  }

  return sections;
}
