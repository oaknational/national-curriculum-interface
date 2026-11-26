"use client";
import {
  OakBox,
  OakFlex,
  OakSpan,
  parseColor,
} from "@oaknational/oak-components";
import { ReactNode, useRef } from "react";
import styled from "styled-components";

import ScrollIndicator from "@/components/atoms/ScrollIndicator";
import useHorizontalScroll from "@/hooks/useHorizontalScroll";
import type { ContentDescriptor, Language, LanguageVariant } from "@/schemas";
import { nonStatutoryText } from "@/utils/descriptor";
import { isPhoneme, splitPhonemeName } from "@/utils/phoneme";

const SOUND_HEADING = "Sound/Phoneme";
const SOUND_HEADING_NOTE =
  "The international phonetic alphabet (IPA) symbols are non-statutory guidance only";

const LANGUAGE_COLUMNS: { language: Language; heading: string }[] = [
  { language: "french", heading: "French" },
  { language: "spanish", heading: "Spanish" },
  { language: "german", heading: "German" },
];

// Authors sometimes write "not used in German" instead of a spelling. That's a
// note, not a spelling, so it's shown as plain text rather than bold.
const NOT_USED = /^not used in\b/i;

// SubStrandCard pads the card by 20px on mobile.
const CARD_PADDING_MOBILE_PX = 20;

const TableArea = styled(OakBox)`
  margin: 0 -${CARD_PADDING_MOBILE_PX}px -${CARD_PADDING_MOBILE_PX}px;

  @media (min-width: 750px) {
    margin: 0;
  }
`;

// `contain: inline-size` stops the wide table from stretching the page: the
// region takes its width from the page, and only the region scrolls. The
// browser's own scroll bar is hidden because the ScrollIndicator above the
// table replaces it. Oak has no props for either.
const ScrollRegion = styled(OakBox)`
  contain: inline-size;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

//  High-contrast mode (forced colours) would draw the gradient as a solid
// block, so the shadow is hidden there.
const EdgeShadow = styled(OakBox)<{ $side: "left" | "right" }>`
  background: linear-gradient(
    to ${({ $side }) => $side},
    transparent,
    ${parseColor("bg-neutral-stronger")} 82.21%
  );

  @media (forced-colors: active) {
    display: none;
  }
`;

const Table = styled(OakBox)`
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;
`;

// On larger screens the sound column, which has the longest text, takes 30% of
// the table and the language columns share the rest.
const HeaderCellBox = styled(OakBox)`
  @media (min-width: 750px) {
    &:first-child {
      width: 30%;
    }
  }
`;

function Spelling({ variant }: { variant: LanguageVariant }) {
  const examples = nonStatutoryText(variant.examples);

  return (
    <OakFlex $flexDirection={"column"} $gap={"spacing-16"}>
      <OakSpan $font={"body-2-bold"}>{variant.graphemes}</OakSpan>
      {examples && <OakSpan $whiteSpace={"pre-line"}>{examples}</OakSpan>}
    </OakFlex>
  );
}

function LanguageCell({
  heading,
  variant,
}: {
  heading: string;
  variant?: LanguageVariant;
}) {
  const graphemes = variant?.graphemes.trim();

  return (
    <OakBox
      as="td"
      $font={"body-2"}
      $color={"text-primary"}
      $pa={"spacing-12"}
      $verticalAlign={"top"}
    >
      {variant && graphemes && !NOT_USED.test(graphemes) ? (
        <Spelling variant={variant} />
      ) : (
        graphemes || `not used in ${heading}`
      )}
    </OakBox>
  );
}

function SoundCell({ name }: { name: string }) {
  const { symbol, description } = splitPhonemeName(name);

  return (
    <OakBox
      as="th"
      scope="row"
      $font={"body-2"}
      $color={"text-primary"}
      $pa={"spacing-12"}
      $verticalAlign={"top"}
    >
      <OakFlex $flexDirection={"column"}>
        <OakSpan>{symbol}</OakSpan>
        {description && (
          <OakSpan $whiteSpace={"pre-line"}>{description}</OakSpan>
        )}
      </OakFlex>
    </OakBox>
  );
}

function HeaderCell({ children }: { children: ReactNode }) {
  return (
    <HeaderCellBox
      as="th"
      scope="col"
      $width={["spacing-160", "auto"]}
      $font={"heading-7"}
      $pa={"spacing-12"}
      $verticalAlign={"top"}
    >
      {children}
    </HeaderCellBox>
  );
}

/** The table itself: a header row, then one row per phoneme. */
function PhonicsTableGrid({
  contentDescriptors,
}: {
  contentDescriptors: ContentDescriptor[];
}) {
  return (
    <Table
      as="table"
      $width={["spacing-640", "100%"]}
      $minWidth={"spacing-640"}
      $textAlign={"left"}
    >
      <thead>
        <OakBox as="tr" $background={"bg-neutral-stronger"}>
          <HeaderCell>
            <OakFlex $flexDirection={"column"}>
              <OakSpan>{SOUND_HEADING}</OakSpan>
              <OakSpan $font={"body-2"}>{SOUND_HEADING_NOTE}</OakSpan>
            </OakFlex>
          </HeaderCell>
          {LANGUAGE_COLUMNS.map(({ heading }) => (
            <HeaderCell key={heading}>{heading}</HeaderCell>
          ))}
        </OakBox>
      </thead>
      <tbody>
        {contentDescriptors.map((phoneme, rowIndex) => (
          <OakBox
            key={phoneme._id}
            as="tr"
            $background={rowIndex % 2 === 0 ? "bg-primary" : "bg-neutral"}
          >
            <SoundCell name={phoneme.name} />
            {LANGUAGE_COLUMNS.map(({ language, heading }) => (
              <LanguageCell
                key={language}
                heading={heading}
                variant={phoneme.languageVariants?.find(
                  (variant) => variant.language === language,
                )}
              />
            ))}
          </OakBox>
        ))}
      </tbody>
    </Table>
  );
}

type PhonicsTableProps = {
  // The sub-strand's name, used to label the scroll region for screen readers.
  label: string;
  // The sub-strand's descriptors, in order. Only the phonemes become rows.
  contentDescriptors: ContentDescriptor[];
};

/**
 * A sub-strand's phonemes: a row per sound with French, Spanish and German
 * spellings. On narrow screens it scrolls sideways in a focusable region, with a
 * scroll bar above.
 */
export default function PhonicsTable({
  label,
  contentDescriptors,
}: PhonicsTableProps) {
  const regionRef = useRef<HTMLDivElement>(null);
  const { overflows, progress, canScrollLeft, canScrollRight } =
    useHorizontalScroll(regionRef);

  const phonemes = contentDescriptors.filter(isPhoneme);
  if (phonemes.length === 0) return null;

  return (
    <TableArea
      $background={["bg-primary", "transparent"]}
      $pt={["spacing-16", "spacing-0"]}
      $pb={["spacing-20", "spacing-0"]}
    >
      <OakFlex $flexDirection={"column"} $gap={"spacing-8"}>
        {overflows && (
          <OakBox $ph={["spacing-20", "spacing-0"]}>
            <ScrollIndicator progress={progress} />
          </OakBox>
        )}
        <OakBox $position={"relative"}>
          <ScrollRegion
            ref={regionRef}
            role="region"
            aria-label={`${label} phonics table`}
            tabIndex={0}
            $overflowX={"auto"}
            // borderColour needs to be set twice due to $ba overriding on larger screens
            $borderColor={["border-neutral", "border-neutral"]}
            $ba={["border-solid-none", "border-solid-s"]}
            $borderRadius={["border-radius-square", "border-radius-m2"]}
          >
            <OakBox
              $width={["max-content", "auto"]}
              $ph={["spacing-20", "spacing-0"]}
            >
              <OakBox
                $overflow={["hidden", "visible"]}
                $borderColor={"border-neutral"}
                $ba={["border-solid-s", "border-solid-none"]}
                $borderRadius={["border-radius-m2", "border-radius-square"]}
              >
                <PhonicsTableGrid contentDescriptors={phonemes} />
              </OakBox>
            </OakBox>
          </ScrollRegion>
          {canScrollLeft && (
            <EdgeShadow
              $side={"left"}
              aria-hidden="true"
              data-testid="scroll-shadow-left"
              $position={"absolute"}
              $top={"spacing-0"}
              $bottom={"spacing-0"}
              $left={"spacing-0"}
              $width={"spacing-24"}
              $pointerEvents={"none"}
              $btlr={["border-radius-square", "border-radius-m2"]}
              $bblr={["border-radius-square", "border-radius-m2"]}
            />
          )}
          {canScrollRight && (
            <EdgeShadow
              $side={"right"}
              aria-hidden="true"
              data-testid="scroll-shadow-right"
              $position={"absolute"}
              $top={"spacing-0"}
              $bottom={"spacing-0"}
              $right={"spacing-0"}
              $width={"spacing-24"}
              $pointerEvents={"none"}
              $btrr={["border-radius-square", "border-radius-m2"]}
              $bbrr={["border-radius-square", "border-radius-m2"]}
            />
          )}
        </OakBox>
      </OakFlex>
    </TableArea>
  );
}
