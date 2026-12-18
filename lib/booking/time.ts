// All hospital times are India time (UTC+05:30, no daylight saving).
const OFFSET = "+05:30";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const parts = (date: string) => date.split("-").map(Number) as [number, number, number];

export const todayIST = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

export function addDays(date: string, n: number) {
  const [y, m, d] = parts(date);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
export function weekdayOf(date: string) {
  const [y, m, d] = parts(date);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
export const isDate = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && addDays(s, 0) === s;
export const isTime = (s: unknown): s is string => typeof s === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
export const slotInstant = (date: string, hhmm: string) => new Date(`${date}T${hhmm}:00${OFFSET}`);

export function dateLabel(date: string) {
  const [, m, d] = parts(date);
  return `${DAYS[weekdayOf(date)]}, ${d} ${MONTHS[m - 1]}`;
}
export function timeLabel(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}
export function formatInstant(iso: string) {
  const d = new Date(iso);
  const o = { timeZone: "Asia/Kolkata" } as const;
  return {
    date: new Intl.DateTimeFormat("en-IN", { ...o, weekday: "long", day: "numeric", month: "long" }).format(d),
    time: new Intl.DateTimeFormat("en-IN", { ...o, hour: "numeric", minute: "2-digit", hour12: true }).format(d).toUpperCase(),
  };
}

const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
/** "10:00" to "12:00" in 15-minute steps gives 10:00, 10:15 ... 11:45. */
export function timesBetween(start: string, end: string, step: number) {
  const out: string[] = [];
  for (let t = mins(start); t + step <= mins(end); t += step)
    out.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
  return out;
}
