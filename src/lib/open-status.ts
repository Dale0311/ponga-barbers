import { DAY_NAMES, TIME_ZONE, WEEKLY_HOURS, type DayOfWeek } from "@/data/business";

export type OpenStatus =
  | { isOpen: true; label: string }
  | { isOpen: false; label: string };

const WEEKDAY_INDEX: Record<string, DayOfWeek> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};

/** The day of the week and minutes since midnight at `moment`, in the shop's time zone. */
function shopClock(moment: Date): { day: DayOfWeek; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(moment);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    day: WEEKDAY_INDEX[get("weekday")],
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

/** "17:00" → 1020 (minutes since midnight). */
function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** "17:00" → "5:00 PM". */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h < 12 ? "AM" : "PM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/**
 * Whether the shop is open at `moment`, with a short label such as
 * "Open · closes 5:00 PM" or "Closed · opens Tue 8:00 AM".
 * Does not know about holidays: it only follows WEEKLY_HOURS.
 */
export function getOpenStatus(moment: Date): OpenStatus {
  const { day, minutes } = shopClock(moment);
  const today = WEEKLY_HOURS[day];

  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (minutes >= open && minutes < close) {
      return { isOpen: true, label: `Open · closes ${formatTime(today.close)}` };
    }
    if (minutes < open) {
      return { isOpen: false, label: `Closed · opens today ${formatTime(today.open)}` };
    }
  }

  // Closed for the rest of today: find the next day with hours.
  for (let offset = 1; offset <= 7; offset++) {
    const next = ((day + offset) % 7) as DayOfWeek;
    const hours = WEEKLY_HOURS[next];
    if (hours) {
      return {
        isOpen: false,
        label: `Closed · opens ${DAY_NAMES[next].short} ${formatTime(hours.open)}`,
      };
    }
  }

  return { isOpen: false, label: "Closed" };
}
