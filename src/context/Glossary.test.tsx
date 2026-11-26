import { fireEvent, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { GlossaryProvider } from "./Glossary";

import PortableTextStem from "@/components/atoms/PortableTextStem";
import GlossaryModal from "@/components/molecules/GlossaryModal";
import { renderWithTheme } from "@/utils/test";

const conversions = vi.hoisted(() => ({ count: 0 }));

// Counts how often text is converted for rendering, i.e. re-rendered.
vi.mock("@/utils/portableText", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/utils/portableText")>();
  return {
    ...actual,
    stemToPortableText: (
      ...args: Parameters<typeof actual.stemToPortableText>
    ) => {
      conversions.count++;
      return actual.stemToPortableText(...args);
    },
  };
});

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

test("opening and closing a term leaves the page's text alone", () => {
  renderWithTheme(
    <GlossaryProvider
      glossary={[
        {
          name: "Clause",
          description: "A group of words.",
          examples: [],
          subjectId: "english-id",
        },
      ]}
      subjectName="English"
    >
      <PortableTextStem text="Write a clause." withGlossary />
      {Array.from({ length: 50 }, (_, i) => (
        <PortableTextStem key={i} text={`Descriptor ${i}.`} withGlossary />
      ))}
      <GlossaryModal />
    </GlossaryProvider>,
  );

  conversions.count = 0;
  fireEvent.click(screen.getByRole("button", { name: "clause" }));
  // Only the modal's own definition.
  expect(conversions.count).toBe(1);

  conversions.count = 0;
  fireEvent.click(screen.getByRole("button", { name: "Close Modal" }));
  expect(conversions.count).toBe(0);
});
