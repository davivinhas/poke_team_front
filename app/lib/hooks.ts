import { useRef, useCallback } from "react";

export function useIntersectionObserver(
  onIntersect: () => void,
  enabled: boolean,
) {
  const ref = useRef<HTMLDivElement | null>(null);

  const sentinelRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (ref.current) {
        // cleanup old observer
      }

      if (!node || !enabled) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            onIntersect();
          }
        },
        { rootMargin: "200px" },
      );

      observer.observe(node);
      ref.current = node;

      return () => observer.disconnect();
    },
    [onIntersect, enabled],
  );

  return sentinelRef;
}
