import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) => {
  // Clamp the value to the input range
  const val = Math.max(inMin, Math.min(inMax, value));
  return ((val - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};
