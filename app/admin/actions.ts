"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { isDate, isTime } from "@/lib/booking/time";
import { store, type Status } from "@/lib/booking/store";
import { isDemo } from "@/lib/supabase/admin";
import { createSupabase } from "@/lib/supabase/server";

const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const uuid = (s: string) => /^[0-9a-f-]{36}$/i.test(s);
const done = (path = "/admin") => revalidatePath(path);

export async function signIn(form: FormData) {
  if (isDemo()) redirect("/admin");
  const supabase = await createSupabase();
  await supabase.auth.signOut();
  const { error } = await supabase.auth.signInWithPassword({ email: text(form, "email"), password: String(form.get("password") ?? "") });
  redirect(error ? "/admin/login?error=1" : "/admin");
}

export async function signOut() {
  if (!isDemo()) await (await createSupabase()).auth.signOut();
  redirect("/admin/login");
}

export async function setStatus(form: FormData) {
  await requireAdmin();
  const id = text(form, "id"), status = text(form, "status");
  if (!uuid(id) || !["booked", "completed", "cancelled", "no_show"].includes(status)) return;
  await store.setStatus(id, status as Status);
  done();
}

export async function setDoctorActive(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  if (uuid(id)) await store.setDoctorActive(id, text(form, "active") === "true");
  done("/admin/schedule");
}

export async function addSchedule(form: FormData) {
  await requireAdmin();
  const doctor_id = text(form, "doctorId"), weekday = Number(text(form, "weekday")), start = text(form, "start"), end = text(form, "end");
  if (!uuid(doctor_id) || !(weekday >= 0 && weekday <= 6) || !isTime(start) || !isTime(end) || end <= start) return;
  await store.addSchedule(doctor_id, weekday, start, end);
  done("/admin/schedule");
}

export async function deleteSchedule(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  if (uuid(id)) await store.deleteSchedule(id);
  done("/admin/schedule");
}

export async function addTimeOff(form: FormData) {
  await requireAdmin();
  const doctor_id = text(form, "doctorId"), off_date = text(form, "date");
  if (!uuid(doctor_id) || !isDate(off_date)) return;
  await store.addTimeOff(doctor_id, off_date, text(form, "note").slice(0, 100) || null);
  done("/admin/schedule");
}

export async function deleteTimeOff(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  if (uuid(id)) await store.deleteTimeOff(id);
  done("/admin/schedule");
}

export async function saveSettings(form: FormData) {
  await requireAdmin();
  const slot_minutes = Number(text(form, "slot")), days_ahead = Number(text(form, "days"));
  if (!(slot_minutes >= 5 && slot_minutes <= 120) || !(days_ahead >= 1 && days_ahead <= 90)) return;
  await store.saveSettings({ slot_minutes, days_ahead });
  done("/admin/schedule");
}
