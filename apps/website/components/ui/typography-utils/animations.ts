"use client";

import { useEffect, useState, type RefObject } from "react";

export const DRAW_IN_MARK_MS = 650;

export function useAnimate(animate?: boolean) {
  return animate !== false;
}

export function useDrawIn(
  ref: RefObject<HTMLElement | null>,
  duration: number,
  enabled: boolean,
) {
  const [isVisible, setIsVisible] = useState(!enabled);

  useEffect(() => {
    if (!enabled) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, ref]);

  useEffect(() => {
    if (!isVisible || !enabled) return;
    const element = ref.current;
    if (!element) return;

    element.animate(
      [
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        { clipPath: "inset(0 0 0 0)", opacity: 1 },
      ],
      {
        duration,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      },
    );
  }, [duration, enabled, isVisible, ref]);
}
