import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Round a number to a specified number of decimal places,
 * avoiding floating-point precision issues.
 */
export function preciseRound(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/**
 * Format a number for display: trim trailing zeros after decimal
 * up to maxDecimals, and add thousand separators.
 */
export function formatNumber(value: number, maxDecimals: number = 6): string {
  const rounded = preciseRound(value, maxDecimals);
  const [intPart, decPart] = rounded.toString().split(".");
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (decPart) {
    const trimmed = decPart.replace(/0+$/, "");
    return trimmed.length > 0 ? `${formattedInt}.${trimmed}` : formattedInt;
  }
  return formattedInt;
}

/**
 * Copy text to clipboard. Returns true on success.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
