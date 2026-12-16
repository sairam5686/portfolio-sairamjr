import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const doodleUiFontFamily =
  'ui-rounded, "Nunito Sans", "Segoe UI", system-ui, sans-serif';

export function doodleUiFontWeight(weight: number) {
  return weight;
}
