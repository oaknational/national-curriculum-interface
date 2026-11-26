import { useSyncExternalStore } from "react";

const subscribeToNothing = () => () => {};

/** True while rendering on the server and hydrating that markup; false after. */
export default function useIsServerMarkup() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => false,
    () => true,
  );
}
