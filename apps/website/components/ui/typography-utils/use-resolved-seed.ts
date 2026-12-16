"use client";

import { useId } from "react";

export function useResolvedSeed(seed?: number) {
  const id = useId();
  if (seed !== undefined) return seed;

  return Array.from(id).reduce((value, character) => {
    return (value * 31 + character.charCodeAt(0)) >>> 0;
  }, 0);
}
