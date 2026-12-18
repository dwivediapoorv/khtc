import "server-only";
import { adminDb } from "@/lib/supabase/admin";
import type { Appointment, Doctor, Settings, Store } from "./store";

const ok = <T,>(r: { data: T | null; error: { message: string } | null }) => {
  if (r.error) throw new Error(r.error.message);
  return r.data as T;
};
const one = <T,>(x: T | T[] | null | undefined) => (Array.isArray(x) ? x[0] : x) ?? null;

export const supabaseStore: Store = {
  async settings() {
    return ok(await adminDb().from("settings").select("slot_minutes,days_ahead").eq("id", 1).single()) as Settings;
  },
  async saveSettings(s) {
    ok(await adminDb().from("settings").update(s).eq("id", 1).select());
  },
  async doctors() {
    const data = ok(await adminDb().from("doctors")
      .select("id,name,speciality,active,schedules(id,weekday,start_time,end_time),time_off(id,off_date,note)").order("sort"));
    return data as Doctor[];
  },
  async takenSlots(doctorId, from, to) {
    const data = ok(await adminDb().from("appointments").select("slot_start").eq("doctor_id", doctorId)
      .neq("status", "cancelled").gte("slot_start", from).lt("slot_start", to)) as { slot_start: string }[];
    return data.map((r) => new Date(r.slot_start).toISOString());
  },
  async upcomingCountForPhone(phone, nowIso) {
    const r = await adminDb().from("appointments").select("id", { count: "exact", head: true })
      .eq("phone", phone).eq("status", "booked").gte("slot_start", nowIso);
    if (r.error) throw new Error(r.error.message);
    return r.count ?? 0;
  },
  async insert(a) {
    const { error } = await adminDb().from("appointments").insert(a);
    if (!error) return "ok";
    if (error.code !== "23505") throw new Error(error.message);
    return error.message.includes("appointments_one_per_slot") ? "slot_taken" : "ref_taken";
  },
  async byRef(ref) {
    const { data, error } = await adminDb().from("appointments").select("slot_start,doctors(name)").eq("ref", ref).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return null;
    return { slot_start: data.slot_start, doctor_name: one(data.doctors as { name: string } | { name: string }[])?.name ?? "" };
  },
  async between(from, to) {
    const data = ok(await adminDb().from("appointments")
      .select("id,ref,slot_start,patient_name,phone,email,reason,status,doctors(name)")
      .gte("slot_start", from).lt("slot_start", to).order("slot_start")) as (Omit<Appointment, "doctor_name"> & { doctors: { name: string } | { name: string }[] | null })[];
    return data.map(({ doctors, ...r }) => ({ ...r, doctor_name: one(doctors)?.name ?? "" }));
  },
  async setStatus(id, status) { ok(await adminDb().from("appointments").update({ status }).eq("id", id).select()); },
  async setDoctorActive(id, active) { ok(await adminDb().from("doctors").update({ active }).eq("id", id).select()); },
  async addSchedule(doctorId, weekday, start, end) {
    ok(await adminDb().from("schedules").insert({ doctor_id: doctorId, weekday, start_time: start, end_time: end }).select());
  },
  async deleteSchedule(id) { ok(await adminDb().from("schedules").delete().eq("id", id).select()); },
  async addTimeOff(doctorId, date, note) {
    ok(await adminDb().from("time_off").upsert({ doctor_id: doctorId, off_date: date, note }, { onConflict: "doctor_id,off_date" }).select());
  },
  async deleteTimeOff(id) { ok(await adminDb().from("time_off").delete().eq("id", id).select()); },
};
