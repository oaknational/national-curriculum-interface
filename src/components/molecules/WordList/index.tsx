"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import styled from "styled-components";

import { SubContentDescriptor } from "@/schemas";

const ENGLISH_HEADING = "English statutory word";

// A lemma's translations arrive as its repeatable supporting guidance: one entry per
// language, in this order. Position is the only thing identifying a language, so a
// column reads its own index rather than a named field.
const LANGUAGE_COLUMNS = [
  { heading: "French", index: 0 },
  { heading: "Spanish", index: 1 },
  { heading: "German", index: 2 },
] as const;

type LanguageColumn = (typeof LANGUAGE_COLUMNS)[number];

/**
 * A lemma's translations (French, Spanish, German). A legacy string is read as French.
 */
function translationsOf({
  supporting_guidance: guidance,
}: SubContentDescriptor) {
  return typeof guidance === "string" ? [guidance] : (guidance ?? []);
}

const Table = styled(OakBox)`
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  width: 100%;
  text-align: left;
  table-layout: fixed;
  overflow-wrap: break-word;
`;

function HeaderCell({ children }: { children: string }) {
  return (
    <OakBox as="th" $font={"heading-7"} $pa={"spacing-12"}>
      {children}
    </OakBox>
  );
}

function BodyCell({ children }: { children: string }) {
  return (
    <OakBox as="td" $font={"body-2"} $color={"text-primary"} $pa={"spacing-12"}>
      {children}
    </OakBox>
  );
}

type VocabularyTableProps = {
  columns: readonly LanguageColumn[];
  subContentDescriptors: SubContentDescriptor[];
  $display: string[];
};

function VocabularyTable({
  columns,
  subContentDescriptors,
  $display,
}: VocabularyTableProps) {
  return (
    <Table
      as="table"
      $display={$display}
      $borderRadius={"border-radius-m2"}
      $borderColor={"border-neutral"}
      $ba={"border-solid-s"}
    >
      <thead>
        <OakBox as="tr" $background={"bg-neutral-stronger"}>
          <HeaderCell>{ENGLISH_HEADING}</HeaderCell>
          {columns.map(({ heading }) => (
            <HeaderCell key={heading}>{heading}</HeaderCell>
          ))}
        </OakBox>
      </thead>
      <tbody>
        {subContentDescriptors.map((lemma, rowIndex) => {
          const translations = translationsOf(lemma);

          return (
            <OakBox
              key={lemma._id}
              as="tr"
              $background={rowIndex % 2 === 0 ? "bg-primary" : "bg-neutral"}
            >
              <BodyCell>{lemma.name}</BodyCell>
              {columns.map(({ heading, index }) => (
                <BodyCell key={heading}>{translations[index] || "-"}</BodyCell>
              ))}
            </OakBox>
          );
        })}
      </tbody>
    </Table>
  );
}

type WordListProps = {
  subContentDescriptors: SubContentDescriptor[];
};

export default function WordList({ subContentDescriptors }: WordListProps) {
  if (subContentDescriptors.length === 0) return null;

  return (
    <OakFlex $flexDirection={"column"} $gap={"spacing-32"} $mt={"spacing-16"}>
      <VocabularyTable
        columns={LANGUAGE_COLUMNS}
        subContentDescriptors={subContentDescriptors}
        $display={["none", "none", "table"]}
      />
      {LANGUAGE_COLUMNS.map((column) => (
        <VocabularyTable
          key={column.heading}
          columns={[column]}
          subContentDescriptors={subContentDescriptors}
          $display={["table", "table", "none"]}
        />
      ))}
    </OakFlex>
  );
}
