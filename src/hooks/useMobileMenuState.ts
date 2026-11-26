import { useCallback, useEffect, useState } from "react";

import { useCloseOnWindowScroll } from "./useCloseOnWindowScroll";

export type MobileMenuState = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

type MobileMenuStateValue = {
  isOpen: boolean;
  pathname: string | null;
};

export function useMobileMenuState(pathname: string | null): MobileMenuState {
  const [state, setState] = useState<MobileMenuStateValue>({
    isOpen: false,
    pathname,
  });

  const close = useCallback(() => {
    setState({
      isOpen: false,
      pathname,
    });
  }, [pathname]);

  const pathnameHasChanged = state.pathname !== pathname;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 750px)");
    function handleChange(e: MediaQueryListEvent) {
      if (e.matches) close();
    }
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, [close]);

  useCloseOnWindowScroll({ enabled: state.isOpen, onClose: close });

  return {
    isOpen: pathnameHasChanged ? false : state.isOpen,
    open: useCallback(() => {
      setState({
        isOpen: true,
        pathname,
      });
    }, [pathname]),
    close,
  };
}
