// Business data for Ponga Barbers.
// Mirrors business-facts.md, which is the source of truth: if they disagree, update this file to match it.

export const BUSINESS_NAME = "Ponga Barbers";

/** The shop's time zone. All "open now" checks use this, wherever the visitor is. */
export const TIME_ZONE = "Asia/Manila";

export const LOCATION = {
  area: "Dolores, Capas, Tarlac",
  landmark: "in front of Waltermart",
} as const;

// ---------- Hours ----------

/** 0 = Sunday … 6 = Saturday (same numbering as JavaScript's Date.getDay()). */
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Opening and closing time in 24-hour "HH:MM" format, or null when closed all day. */
export type DayHours = { open: string; close: string } | null;

export const WEEKLY_HOURS: Record<DayOfWeek, DayHours> = {
  0: { open: "08:00", close: "20:00" }, // Sun
  1: null, // Mon: closed
  2: { open: "08:00", close: "17:00" }, // Tue
  3: { open: "08:00", close: "17:00" }, // Wed
  4: { open: "08:00", close: "17:00" }, // Thu
  5: { open: "08:00", close: "17:00" }, // Fri
  6: { open: "08:00", close: "20:00" }, // Sat
};

export const DAY_NAMES: Record<DayOfWeek, { short: string; long: string }> = {
  0: { short: "Sun", long: "Sunday" },
  1: { short: "Mon", long: "Monday" },
  2: { short: "Tue", long: "Tuesday" },
  3: { short: "Wed", long: "Wednesday" },
  4: { short: "Thu", long: "Thursday" },
  5: { short: "Fri", long: "Friday" },
  6: { short: "Sat", long: "Saturday" },
};

// ---------- Services & prices ----------

export type Service = {
  name: string;
  /** Price in PHP from Tuesday to Friday. */
  weekdayPrice: number;
};

export const SERVICES: readonly Service[] = [
  { name: "Taper Fades", weekdayPrice: 150 },
  { name: "Short Classics", weekdayPrice: 150 },
  { name: "Textured & French Crops", weekdayPrice: 200 },
  { name: "Volume & Slicked Styles", weekdayPrice: 200 },
];

/** Extra PHP charged per cut on weekends. */
export const WEEKEND_SURCHARGE = 50;

/** Days the weekend surcharge applies: Sunday and Saturday. */
export const WEEKEND_DAYS: readonly DayOfWeek[] = [0, 6];

/** Weekend price for a cut. Always use this instead of typing a weekend price by hand. */
export function weekendPrice(weekdayPrice: number): number {
  return weekdayPrice + WEEKEND_SURCHARGE;
}
