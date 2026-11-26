import { useEffect, useState } from "react";

export default function useHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const fn = () => setHash(window.location.hash.slice(1));

    fn();

    window.addEventListener("hashchange", fn);
    return () => {
      window.removeEventListener("hashchange", fn);
    };
  }, []);
  return hash;
}
