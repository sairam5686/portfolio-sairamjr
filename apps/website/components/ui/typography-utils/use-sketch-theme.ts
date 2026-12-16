"use client";

import { useTheme } from "next-themes";

export function useSketchTheme(sketchColor?: string) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return {
    isDark,
    ink: sketchColor ?? (isDark ? "#fafafa" : "#171717"),
    accent: sketchColor ?? (isDark ? "#fbbf24" : "#d97706"),
    accentFill: isDark ? "rgba(251, 191, 36, 0.16)" : "rgba(251, 191, 36, 0.38)",
    paper: isDark ? "#171717" : "#fafafa",
  };
}
