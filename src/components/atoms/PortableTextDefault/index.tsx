import {
  OakFontToken,
  OakLI,
  OakLink,
  OakOL,
  OakP,
  OakScreenReader,
  OakSpan,
  OakUL,
} from "@oaknational/oak-components";
import {
  PortableText,
  PortableTextComponents,
  PortableTextMarkComponentProps,
  PortableTextProps,
  PortableTextTypeComponentProps,
} from "@portabletext/react";
import type { TypedObject, PortableTextBlock } from "@portabletext/types";

import type { PortableTextMath } from "@/utils/portableText";
import GlossaryTerm from "@/components/atoms/GlossaryTerm";

type Font = OakFontToken | OakFontToken[];

const componentsByFont = new Map<string, PortableTextComponents>();

/**
 * Built once per font. Fresh component functions on every render would
 * remount the text whenever a parent re-renders, taking focus and a modal's
 * return target with it.
 */
function componentsFor($font: Font): PortableTextComponents {
  const key = [$font].flat().join();
  const cached = componentsByFont.get(key);
  if (cached) return cached;

  const components: PortableTextComponents = {
    block: {
      normal: (props) => {
        return <OakP $font={$font}>{props.children}</OakP>;
      },
    },
    list: {
      bullet: ({ children }) => <OakUL>{children}</OakUL>,
      number: ({ children }) => <OakOL>{children}</OakOL>,
    },
    listItem: {
      bullet: ({ children }) => <OakLI $font={$font}>{children}</OakLI>,
      number: ({ children }) => <OakLI $font={$font}>{children}</OakLI>,
    },
    types: {
      math: ({ value }: PortableTextTypeComponentProps<PortableTextMath>) => (
        // `svg` is our own build output. Screen readers skip it and read the
        // label (see "Maths (MathJax)" in the README).
        <>
          <span
            className="math"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: value.svg }}
          />
          <OakScreenReader>{value.label}</OakScreenReader>
        </>
      ),
    },
    marks: {
      strong: (props) => {
        return <OakSpan as="strong">{props.children}</OakSpan>;
      },
      em: (props) => {
        return <OakSpan as="em">{props.children}</OakSpan>;
      },
      link: (props) => {
        return <OakLink href={props.value.href}>{props.children}</OakLink>;
      },
      glossary: (
        props: PortableTextMarkComponentProps<{
          _type: "glossary";
          term: string;
        }>,
      ) => {
        return (
          <GlossaryTerm term={props.value?.term ?? props.text}>
            {props.children}
          </GlossaryTerm>
        );
      },
    },
  };
  componentsByFont.set(key, components);
  return components;
}

export default function PortableTextDefault<
  T extends TypedObject = PortableTextBlock,
>({
  value,
  $font = "body-1",
}: {
  value: PortableTextProps<T>["value"];
  $font?: Font;
}) {
  return <PortableText value={value} components={componentsFor($font)} />;
}
