"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Glossary } from "@/schemas";
import {
  createGlossaryIndex,
  glossaryKey,
  type GlossaryIndex,
} from "@/utils/glossary";

type ActiveGlossaryTerm = {
  term: Glossary;
  /** Where focus goes on close when the opener has gone (e.g. a closed side modal). */
  returnFocusTo?: HTMLElement | null;
};

type GlossaryContextValue = {
  index: GlossaryIndex | null;
  subjectName?: string;
  /** The full glossary page, for sub-subjects that have one. */
  fullGlossaryHref?: string;
  openTerm: (
    name: string,
    options?: { returnFocusTo?: HTMLElement | null },
  ) => void;
  closeTerm: () => void;
};

export const GlossaryContext = createContext<GlossaryContextValue>({
  index: null,
  openTerm: () => {},
  closeTerm: () => {},
});

/**
 * The open term, apart from `GlossaryContext` so that opening one re-renders
 * only the modal, not every text that links to terms.
 */
const ActiveGlossaryTermContext = createContext<ActiveGlossaryTerm | null>(
  null,
);

/**
 * Called before a term opens from inside another modal, so that modal can
 * close first. Returns where focus should go when the glossary closes.
 */
export const GlossaryBeforeOpenContext = createContext<
  (() => HTMLElement | null | undefined) | undefined
>(undefined);

/** The sub-subject's glossary, read by `<PortableTextStem withGlossary>`. */
export function GlossaryProvider({
  glossary,
  subjectName,
  fullGlossaryHref,
  children,
}: {
  glossary: Glossary[];
  subjectName: string;
  fullGlossaryHref?: string;
  children: ReactNode;
}) {
  const index = useMemo(() => createGlossaryIndex(glossary), [glossary]);
  const [active, setActive] = useState<ActiveGlossaryTerm | null>(null);

  const openTerm = useCallback<GlossaryContextValue["openTerm"]>(
    (name, options) => {
      const term = index?.termsByKey.get(glossaryKey(name));
      if (!term) return;
      // A term opened from inside the glossary modal swaps its content, so the
      // original return target still applies.
      setActive((previous) => ({
        term,
        returnFocusTo: previous
          ? previous.returnFocusTo
          : options?.returnFocusTo,
      }));
    },
    [index],
  );
  const closeTerm = useCallback(() => setActive(null), []);

  // This provider sits in the subject layout, which stays mounted from page to
  // page, so a term would otherwise stay open after Back or Forward. Not on
  // pathname changes: the side modal rewrites the URL as a term opens from it.
  useEffect(() => {
    window.addEventListener("popstate", closeTerm);
    return () => window.removeEventListener("popstate", closeTerm);
  }, [closeTerm]);

  const value = useMemo(
    () => ({ index, subjectName, fullGlossaryHref, openTerm, closeTerm }),
    [index, subjectName, fullGlossaryHref, openTerm, closeTerm],
  );

  return (
    <GlossaryContext value={value}>
      <ActiveGlossaryTermContext value={active}>
        {children}
      </ActiveGlossaryTermContext>
    </GlossaryContext>
  );
}

export function useGlossary() {
  return useContext(GlossaryContext);
}

/** The open term, or null. Only the modal should need this. */
export function useActiveGlossaryTerm() {
  return useContext(ActiveGlossaryTermContext);
}
