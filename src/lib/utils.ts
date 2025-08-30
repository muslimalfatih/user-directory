import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPhoneNumber(phone: string): string {
  return phone.replace(/[^\d\s()]/g, '');
}

export function isValidUrl(string: string): boolean {
  try {
    new URL(string.startsWith('http') ? string : `https://${string}`);
    return true;
  } catch {
    return false;
  }
}