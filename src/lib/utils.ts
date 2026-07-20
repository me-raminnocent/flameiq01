import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(timestamp: string | number | Date) {
  const value = new Date(timestamp);

  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    month: "short",
    day: "numeric",
  }).format(value);
}

export function createWhatsAppBookingUrl(message: string, phoneNumber?: string) {
  const sanitized = (phoneNumber || "").replace(/[^\d]/g, "");
  const base = sanitized ? `https://wa.me/${sanitized}` : "https://wa.me/";

  return `${base}?text=${encodeURIComponent(message)}`;
}
