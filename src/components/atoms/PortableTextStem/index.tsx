"use client";
import type { OakFontToken } from "@oaknational/oak-components";

import PortableTextDefault from "@/components/atoms/PortableTextDefault";
import { useGlossary } from "@/context/Glossary";
import { useMathHtml } from "@/context/MathHtml";
import { stemToPortableText } from "@/utils/portableText";

/**
 * How client components render stems: maths comes pre-rendered from context.
 * `withGlossary` turns the sub-subject's glossary terms into buttons that open
 * their definitions; it does nothing outside a `<GlossaryProvider>`.
 */
export default function PortableTextStem({
  text,
  $font,
  style,
  withGlossary = false,
  glossaryExcludeTerm,
}: {
  text: string;
  $font?: OakFontToken | OakFontToken[];
  style?: string;
  withGlossary?: boolean;
  /** A term not to link, e.g. the one being defined. */
  glossaryExcludeTerm?: string;
}) {
  const mathHtml = useMathHtml();
  const { index } = useGlossary();
  const glossary =
    withGlossary && index
      ? { index, excludeTerm: glossaryExcludeTerm }
      : undefined;

  return (
    <PortableTextDefault
      $font={$font}
      value={stemToPortableText(text, mathHtml, style, glossary)}
    />
  );
}
