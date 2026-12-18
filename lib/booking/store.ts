import "server-only";
import { isDemo } from "@/lib/supabase/admin";
import { memoryStore } from "./memory-store";
import { supabaseStore } from "./supabase-store";

export type Status = "booked" | "completed" | "cancelled" | "no_show";
export type Settings = { slot_minutes: number; days_ahead: number };
export type Schedule = { id: string; weekday: number; start_time: string; end_time: string };
export type TimeOff = { id: string; off_date: string; note: string | null };
export type Doctor = { id: string; name: string; speciality: string; active: boolean; schedules: Schedule[]; time_off: TimeOff[] };
export type Appointment = {
  id: string; ref: string; slot_start: string; patient_name: string; phone: string;
  email: string | null; reason: string | null; status: Status; doctor_name: string;
};
export type NewAppointment = { ref: string; doctor_id: string; slot_start: string; patient_name: string; phone: string; email: string | null; reason: string | null };

/** Everything the booking pages need from the database. Supabase in production, memory in demo mode. */
export interface Store {
  settings(): Promise<Settings>;
  saveSettings(s: Settings): Promise<void>;
  doctors(): Promise<Doctor[]>;
  /** Start times (ISO) of live bookings for a doctor in [from, to). */
  takenSlots(doctorId: string, from: string, to: string): Promise<string[]>;
  upcomingCountForPhone(phone: string, nowIso: string): Promise<number>;
  insert(a: NewAppointment): Promise<"ok" | "slot_taken" | "ref_taken">;
  byRef(ref: string): Promise<{ slot_start: string; doctor_name: string } | null>;
  between(from: string, to: string): Promise<Appointment[]>;
  setStatus(id: string, status: Status): Promise<void>;
  setDoctorActive(id: string, active: boolean): Promise<void>;
  addSchedule(doctorId: string, weekday: number, start: string, end: string): Promise<void>;
  deleteSchedule(id: string): Promise<void>;
  addTimeOff(doctorId: string, date: string, note: string | null): Promise<void>;
  deleteTimeOff(id: string): Promise<void>;
}

export const store: Store = isDemo() ? memoryStore : supabaseStore;
