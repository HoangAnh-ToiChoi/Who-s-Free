import { useSyncExternalStore } from "react";

const subscribe = (onChange) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};

export const useViewportHeight = () => useSyncExternalStore(subscribe, () => window.innerHeight);
