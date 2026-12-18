import "server-only";
import { randomUUID } from "node:crypto";
import type { Appointment, Doctor, Settings, Store } from "./store";

// Demo mode only: sample data held in memory. It is lost on restart and is not shared between servers.
type Row = Appointment & { doctor_id: string };
type State = { settings: Settings; doctors: Doctor[]; appts: Row[] };
const g = globalThis as unknown as { __khtcDemo?: State };

function seed(): State {
  // Fixed ids: on Vercel each server instance seeds its own copy, so ids must match across instances.
  const fixed = (kind: number, n: number) => `00000000-0000-4000-8000-${String(kind).padStart(4, "0")}${String(n).padStart(8, "0")}`;
  let di = 0;
  const doc = (name: string, speciality: string, active: boolean, hours: [number, string, string][]): Doctor => {
    const n = ++di;
    return { id: fixed(1, n), name, speciality, active, time_off: [],
      schedules: hours.map(([weekday, start_time, end_time], i) => ({ id: fixed(2, n * 10 + i), weekday, start_time, end_time })) };
  };
  return {
    settings: { slot_minutes: 15, days_ahead: 14 }, appts: [],
    doctors: [
      doc("Dr. K K Mittal", "Orthopaedics", true, [[1, "10:00", "13:00"], [3, "10:00", "13:00"], [5, "10:00", "13:00"]]),
      doc("Dr. Nitin Kaushik", "Orthopaedics", true, [[2, "16:00", "19:00"], [4, "16:00", "19:00"], [6, "10:00", "13:00"]]),
      doc("Dr. Manish Mittal", "Cardiology", false, []),
      doc("Dr. Himanshu Aggarwal", "Rheumatology", false, []),
    ],
  };
}
const s = () => (g.__khtcDemo ??= seed());
const iso = (x: string) => new Date(x).toISOString();
const find = (id: string) => s().doctors.find((d) => d.id === id);

export const memoryStore: Store = {
  async settings() { return { ...s().settings }; },
  async saveSettings(v) { s().settings = { ...v }; },
  async doctors() { return structuredClone(s().doctors); },
  async takenSlots(doctorId, from, to) {
    return s().appts.filter((a) => a.doctor_id === doctorId && a.status !== "cancelled" && a.slot_start >= iso(from) && a.slot_start < iso(to)).map((a) => a.slot_start);
  },
  async upcomingCountForPhone(phone, nowIso) {
    return s().appts.filter((a) => a.phone === phone && a.status === "booked" && a.slot_start >= iso(nowIso)).length;
  },
  async insert(a) {
    const at = iso(a.slot_start);
    if (s().appts.some((x) => x.ref === a.ref)) return "ref_taken";
    if (s().appts.some((x) => x.doctor_id === a.doctor_id && x.slot_start === at && x.status !== "cancelled")) return "slot_taken";
    s().appts.push({ id: randomUUID(), ref: a.ref, doctor_id: a.doctor_id, slot_start: at, patient_name: a.patient_name, phone: a.phone,
      email: a.email, reason: a.reason, status: "booked", doctor_name: find(a.doctor_id)?.name ?? "" });
    return "ok";
  },
  async byRef(ref) {
    const a = s().appts.find((x) => x.ref === ref);
    return a ? { slot_start: a.slot_start, doctor_name: a.doctor_name } : null;
  },
  async between(from, to) {
    return s().appts.filter((a) => a.slot_start >= iso(from) && a.slot_start < iso(to)).sort((a, b) => a.slot_start.localeCompare(b.slot_start)).map((a) => ({ ...a }));
  },
  async setStatus(id, status) {
    const a = s().appts.find((x) => x.id === id);
    if (!a) return;
    // Same rule as the database: restoring a cancelled booking fails if the slot was taken meanwhile.
    if (status !== "cancelled" && a.status === "cancelled" && s().appts.some((x) => x !== a && x.doctor_id === a.doctor_id && x.slot_start === a.slot_start && x.status !== "cancelled")) throw new Error("slot taken");
    a.status = status;
  },
  async setDoctorActive(id, active) { const d = find(id); if (d) d.active = active; },
  async addSchedule(doctorId, weekday, start, end) { find(doctorId)?.schedules.push({ id: randomUUID(), weekday, start_time: start, end_time: end }); },
  async deleteSchedule(id) { s().doctors.forEach((d) => (d.schedules = d.schedules.filter((x) => x.id !== id))); },
  async addTimeOff(doctorId, date, note) {
    const d = find(doctorId);
    if (!d) return;
    d.time_off = d.time_off.filter((o) => o.off_date !== date);
    d.time_off.push({ id: randomUUID(), off_date: date, note });
  },
  async deleteTimeOff(id) { s().doctors.forEach((d) => (d.time_off = d.time_off.filter((x) => x.id !== id))); },
};
