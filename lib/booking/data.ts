import "server-only";
import { addDays, isDate, slotInstant, timeLabel, timesBetween, todayIST, weekdayOf } from "./time";
import { store } from "./store";

export type BookableDoctor = { id: string; name: string; speciality: string; weekdays: number[] };

/** Doctors who are switched on and have at least one OPD day. */
export async function getBookableDoctors(): Promise<BookableDoctor[]> {
  return (await store.doctors())
    .filter((d) => d.active && d.schedules.length)
    .map((d) => ({ id: d.id, name: d.name, speciality: d.speciality, weekdays: [...new Set(d.schedules.map((s) => s.weekday))] }));
}

/** Open slots for one doctor on one day: schedule, minus time off, minus taken, minus past. */
export async function getSlots(doctorId: string, date: string) {
  const settings = await store.settings();
  const today = todayIST();
  if (!isDate(date) || date < today || date > addDays(today, settings.days_ahead - 1)) return [];
  const doctor = (await store.doctors()).find((d) => d.id === doctorId);
  if (!doctor?.active || doctor.time_off.some((o) => o.off_date === date)) return [];
  const taken = new Set((await store.takenSlots(doctorId, slotInstant(date, "00:00").toISOString(), slotInstant(addDays(date, 1), "00:00").toISOString())).map((t) => new Date(t).getTime()));
  const times = new Set<string>();
  for (const s of doctor.schedules.filter((x) => x.weekday === weekdayOf(date)))
    timesBetween(s.start_time, s.end_time, settings.slot_minutes).forEach((t) => times.add(t));
  const now = Date.now();
  return [...times].sort()
    .filter((t) => { const at = slotInstant(date, t).getTime(); return at > now && !taken.has(at); })
    .map((t) => ({ time: t, label: timeLabel(t) }));
}
