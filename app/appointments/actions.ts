"use server";

import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { getSlots } from "@/lib/booking/data";
import { isDate, isTime, slotInstant } from "@/lib/booking/time";
import { adminDb, bookingEnabled } from "@/lib/supabase/admin";
import { PHONE } from "@/lib/site";

export type BookState = { error?: string; values?: Record<string, string> };

const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const makeRef = () => Array.from({ length: 8 }, () => CODE[randomInt(CODE.length)]).join("");
const MAX_ACTIVE_PER_PHONE = 3;

export async function bookAppointment(_: BookState, form: FormData): Promise<BookState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = { name: get("name"), phone: get("phone"), email: get("email"), reason: get("reason") };
  const fail = (error: string): BookState => ({ error, values });

  if (!bookingEnabled()) return fail(`Online booking is not available yet. Please call ${PHONE}.`);

  const doctorId = get("doctorId"), date = get("date"), time = get("time");
  const phone = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(values.phone.replace(/[\s-]/g, ""))?.[1];

  if (!/^[0-9a-f-]{36}$/i.test(doctorId) || !isDate(date) || !isTime(time)) return fail("Choose a doctor, a day and a time.");
  if (values.name.length < 2 || values.name.length > 80) return fail("Enter the patient's name.");
  if (!phone) return fail("Enter a valid 10-digit mobile number.");
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return fail("Enter a valid email address, or leave it blank.");
  if (values.reason.length > 200) return fail("Keep the reason under 200 characters.");
  if (form.get("consent") !== "on") return fail("Please tick the box to agree.");

  try {
    // Only slots the server itself would offer can be booked, so a forged time is rejected.
    if (!(await getSlots(doctorId, date)).some((s) => s.time === time)) return fail("That time is no longer available. Please pick another.");

    const db = adminDb();
    const { count } = await db.from("appointments").select("id", { count: "exact", head: true })
      .eq("phone", phone).eq("status", "booked").gte("slot_start", new Date().toISOString());
    if ((count ?? 0) >= MAX_ACTIVE_PER_PHONE) return fail(`This number already has ${MAX_ACTIVE_PER_PHONE} upcoming appointments. Please call ${PHONE} to book more.`);

    for (let attempt = 0; attempt < 3; attempt++) {
      const ref = makeRef();
      const { error } = await db.from("appointments").insert({
        ref, doctor_id: doctorId, slot_start: slotInstant(date, time).toISOString(),
        patient_name: values.name, phone, email: values.email || null, reason: values.reason || null,
      });
      if (!error) redirect(`/appointments/confirmed?ref=${ref}`);
      if (error.code !== "23505") throw error;
      if (error.message.includes("appointments_one_per_slot")) return fail("Someone just booked that time. Please pick another.");
      // otherwise the reference code collided: try a new one
    }
    throw new Error("could not create a reference");
  } catch (e) {
    if (e && typeof e === "object" && "digest" in e && String((e as { digest: unknown }).digest).startsWith("NEXT_REDIRECT")) throw e;
    return fail(`Something went wrong. Please try again, or call ${PHONE}.`);
  }
}
