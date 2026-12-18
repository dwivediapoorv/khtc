import "server-only";
import { adminDb } from "@/lib/supabase/admin";
import { addDays, isDate, slotInstant, timeLabel, timesBetween, todayIST, weekdayOf } from "./time";

export type Settings = { slot_minutes: number; days_ahead: number };
export type BookableDoctor = { id: string; name: string; speciality: string; weekdays: number[] };

export async function getSettings(): Promise<Settings> {
  const { data, error } = await adminDb().from("settings").select("slot_minutes,days_ahead").eq("id", 1).single();
  if (error) throw error;
  return data as Settings;
}

/** Doctors who are switched on and have at least one OPD day. */
export async function getBookableDoctors(): Promise<BookableDoctor[]> {
  const { data, error } = await adminDb().from("doctors").select("id,name,speciality,schedules(weekday)").eq("active", true).order("sort");
  if (error) throw error;
  return (data as { id: string; name: string; speciality: string; schedules: { weekday: number }[] }[])
    .filter((d) => d.schedules.length)
    .map((d) => ({ id: d.id, name: d.name, speciality: d.speciality, weekdays: [...new Set(d.schedules.map((s) => s.weekday))] }));
}

/** Open slots for one doctor on one day: schedule, minus time off, minus taken, minus past. */
export async function getSlots(doctorId: string, date: string) {
  const settings = await getSettings();
  const today = todayIST();
  if (!isDate(date) || date < today || date > addDays(today, settings.days_ahead - 1)) return [];
  const db = adminDb();
  const [doc, sched, off, taken] = await Promise.all([
    db.from("doctors").select("id").eq("id", doctorId).eq("active", true).maybeSingle(),
    db.from("schedules").select("start_time,end_time").eq("doctor_id", doctorId).eq("weekday", weekdayOf(date)),
    db.from("time_off").select("id").eq("doctor_id", doctorId).eq("off_date", date).maybeSingle(),
    db.from("appointments").select("slot_start").eq("doctor_id", doctorId).neq("status", "cancelled")
      .gte("slot_start", slotInstant(date, "00:00").toISOString()).lt("slot_start", slotInstant(addDays(date, 1), "00:00").toISOString()),
  ]);
  if (doc.error || sched.error || off.error || taken.error) throw doc.error ?? sched.error ?? off.error ?? taken.error;
  if (!doc.data || off.data) return [];
  const booked = new Set((taken.data as { slot_start: string }[]).map((r) => new Date(r.slot_start).getTime()));
  const times = new Set<string>();
  for (const s of sched.data as { start_time: string; end_time: string }[])
    timesBetween(s.start_time, s.end_time, settings.slot_minutes).forEach((t) => times.add(t));
  const now = Date.now();
  return [...times].sort()
    .filter((t) => { const at = slotInstant(date, t).getTime(); return at > now && !booked.has(at); })
    .map((t) => ({ time: t, label: timeLabel(t) }));
}
