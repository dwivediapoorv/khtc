"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { bookAppointment, type BookState } from "@/app/appointments/actions";

type Doctor = { id: string; name: string; speciality: string; weekdays: number[] };
type Day = { date: string; weekday: number; label: string };
type Slot = { time: string; label: string };

const chip = "rounded border-2 px-3 py-2 text-center font-semibold disabled:cursor-not-allowed disabled:opacity-40";
const picked = "border-board bg-board text-white";
const idle = "border-board/30 bg-white hover:border-board";
const input = "mt-1 w-full rounded border-2 border-board/30 bg-white px-3 py-2.5 focus:border-board";
const legend = "mb-3 font-display text-xl font-bold";

export default function BookingForm({ doctors, days, phone }: { doctors: Doctor[]; days: Day[]; phone: string }) {
  const [doctorId, setDoctorId] = useState(doctors.length === 1 ? doctors[0].id : "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [reload, setReload] = useState(0);
  const [hideError, setHideError] = useState(false);
  const alertRef = useRef<HTMLParagraphElement>(null);
  const [state, action, pending] = useActionState<BookState, FormData>(bookAppointment, {});
  const doctor = doctors.find((d) => d.id === doctorId);
  const v = state.values ?? {};

  useEffect(() => {
    setTime("");
    if (!doctorId || !date) return setSlots(null);
    const ctl = new AbortController();
    setSlots(null);
    fetch(`/api/slots?doctorId=${doctorId}&date=${date}`, { signal: ctl.signal })
      .then((r) => r.json())
      .then((j) => setSlots(j.slots ?? []))
      .catch((e) => e.name !== "AbortError" && setSlots([]));
    return () => ctl.abort();
  }, [doctorId, date, reload]);

  // If the chosen time was taken while the form was open, refresh the list.
  useEffect(() => {
    if (state.error?.includes("pick another")) setReload((n) => n + 1);
    if (state.error) setTimeout(() => alertRef.current?.scrollIntoView({ block: "center", behavior: "smooth" }), 80);
  }, [state]);

  // The message stays until the patient changes the doctor, day or time, or submits again.
  const error = state.error && !hideError ? (
    <p ref={alertRef} role="alert" className="rounded border-2 border-alert bg-alert/5 p-3 font-semibold text-alert">{state.error}</p>
  ) : null;

  return (
    <form action={action} onSubmit={() => setHideError(false)} className="grid max-w-[640px] gap-8">
      <fieldset>
        <legend className={legend}>Choose a doctor</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {doctors.map((d) => (
            <label key={d.id}>
              <input type="radio" name="pick" className="peer sr-only" checked={d.id === doctorId}
                onChange={() => { setHideError(true); setDoctorId(d.id); if (date && !d.weekdays.includes(days.find((x) => x.date === date)!.weekday)) setDate(""); }} />
              <span className="block cursor-pointer rounded-xl border-2 border-board/30 bg-white p-4 peer-checked:border-board peer-checked:bg-board/10 peer-focus-visible:outline-3 peer-focus-visible:outline-sign">
                <span className="block font-display text-lg font-bold">{d.name}</span>
                <span className="text-board">{d.speciality}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={!doctor}>
        <legend className={legend}>Choose a day</legend>
        <div className="flex flex-wrap gap-2">
          {days.map((d) => (
            <button key={d.date} type="button" aria-pressed={d.date === date} disabled={!doctor || !doctor.weekdays.includes(d.weekday)}
              onClick={() => { setHideError(true); setDate(d.date); }} className={`${chip} ${d.date === date ? picked : idle}`}>{d.label}</button>
          ))}
        </div>
      </fieldset>

      {date && (
        <fieldset>
          <legend className={legend}>Choose a time</legend>
          <div aria-live="polite">
            {slots === null && <p>Loading times…</p>}
            {slots?.length === 0 && <p>No times left on this day. Please choose another day.</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            {slots?.map((s) => (
              <button key={s.time} type="button" aria-pressed={s.time === time} onClick={() => { setHideError(true); setTime(s.time); }}
                className={`${chip} ${s.time === time ? picked : idle}`}>{s.label}</button>
            ))}
          </div>
        </fieldset>
      )}

      {!time && error}

      {time && (
        <fieldset className="grid gap-4">
          <legend className={legend}>Patient details</legend>
          <input type="hidden" name="doctorId" value={doctorId} />
          <input type="hidden" name="date" value={date} />
          <input type="hidden" name="time" value={time} />
          <label>Patient name<input name="name" required maxLength={80} autoComplete="name" defaultValue={v.name} className={input} /></label>
          <label>Mobile number<input name="phone" type="tel" inputMode="numeric" required maxLength={14} autoComplete="tel" defaultValue={v.phone} className={input} /></label>
          <label>Email (optional)<input name="email" type="email" autoComplete="email" defaultValue={v.email} className={input} /></label>
          <label>Reason for visit (optional)
            <input name="reason" maxLength={200} defaultValue={v.reason} className={input} />
            <span className="text-sm">A few words only, for example “knee pain”. Do not enter reports or test results.</span>
          </label>
          <label className="flex items-start gap-3">
            <input type="checkbox" name="consent" required className="mt-1.5 size-5 shrink-0" />
            <span>I agree that the hospital may store these details to manage this appointment and contact me about it.</span>
          </label>
          {error}
          <button disabled={pending} className="rounded bg-alert px-5 py-3 text-lg font-bold text-white disabled:opacity-60">
            {pending ? "Booking…" : "Book appointment"}
          </button>
          <p className="text-sm">For emergencies, call {phone} or 112. Do not wait for an appointment.</p>
        </fieldset>
      )}
    </form>
  );
}
