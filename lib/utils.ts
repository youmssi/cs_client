import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { PRICE_CURRENCY } from "@/lib/constants"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const truncate = (text: string, length: number) => {
  return text.length > length ? text.slice(0, length) + '...' : text
}

export const formatNumber = (number: number, locale: string = 'en-US') : string => {
  return new Intl.NumberFormat(locale, {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(number)
}

/** Split newline-separated text into trimmed, non-empty lines. */
export function parseBullets(text?: string | null): string[] {
  if (!text) return []
  return text.split("\n").map((b) => b.trim()).filter(Boolean)
}

/** A whole-unit price in the reference currency, written the way the locale writes it ("$1,500", "1 500 $US"). */
export function formatPrice(amount: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: PRICE_CURRENCY,
    maximumFractionDigits: 0,
  }).format(amount)
}
