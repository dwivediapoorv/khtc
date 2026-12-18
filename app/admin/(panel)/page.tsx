import Link from "next/link";
import { setStatus } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";
import { addDays, dateLabel, isDate, slotInstant, todayIST, formatInstant } from "@/lib/booking/time";
import { adminDb } from "@/lib/supabase/admin";

type Row = { id: string; ref: string; slot_start: string; patient_name: string; phone: string; email: string | null; reason: string | null; status: string; doctors: { name: string } | { name: string }[] | null };
const LABEL: Record<string, string> = { booked: "Booked", completed: "Seen", cancelled: "Cancelled", no_show: "Did not come" };
const btn = "rounded border-2 border-board/40 px-2.5 py-1 text-sm font-semibold hover:border-board";

export default async function Page({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const date = isDate(sp.date) ? sp.date : todayIST();
  const { data, error } = await adminDb().from("appointments")
    .select("id,ref,slot_start,patient_name,phone,email,reason,status,doctors(name)")
    .gte("slot_start", slotInstant(date, "00:00").toISOString()).lt("slot_start", slotInstant(addDays(date, 1), "00:00").toISOString())
    .order("slot_start");
  const rows = (data ?? []) as Row[];
  const live = rows.filter((r) => r.status !== "cancelled").length;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link href={`/admin?date=${addDays(date, -1)}`} className={btn}>Previous day</Link>
        <h1 className="text-2xl! md:text-3xl!">{dateLabel(date)}{date === todayIST() && " (today)"}</h1>
        <Link href={`/admin?date=${addDays(date, 1)}`} className={btn}>Next day</Link>
        <form className="ml-auto flex items-center gap-2"><input type="date" name="date" defaultValue={date} className="rounded border-2 border-board/30 px-2 py-1" /><button className={btn}>Go</button></form>
      </div>
      <p className="mb-4">{live} appointment{live === 1 ? "" : "s"}</p>
      {error && <p role="alert" className="mb-4 font-semibold text-alert">Could not load bookings. Check the database setup.</p>}
      {!error && rows.length === 0 && <p>No bookings on this day.</p>}
      <ul className="grid gap-3">
        {rows.map((r) => {
          const doc = Array.isArray(r.doctors) ? r.doctors[0] : r.doctors;
          return (
            <li key={r.id} className={`grid gap-2 rounded-xl border-2 p-4 md:grid-cols-[110px_1fr_auto] ${r.status === "cancelled" ? "border-board/15 opacity-60" : "border-board/30"}`}>
              <div className="font-display text-xl font-bold">{formatInstant(r.slot_start).time}</div>
              <div>
                <div className="font-semibold">{r.patient_name} <span className="font-normal">with {doc?.name}</span></div>
                <div><a className="text-board underline" href={`tel:+91${r.phone}`}>{r.phone}</a>{r.email && <> · {r.email}</>}</div>
                {r.reason && <div className="text-sm">Reason: {r.reason}</div>}
                <div className="text-sm">{LABEL[r.status]} · Ref {r.ref}</div>
              </div>
              <form action={setStatus} className="flex flex-wrap content-start gap-2">
                <input type="hidden" name="id" value={r.id} />
                {r.status !== "completed" && <button name="status" value="completed" className={btn}>Seen</button>}
                {r.status !== "no_show" && <button name="status" value="no_show" className={btn}>Did not come</button>}
                {r.status !== "cancelled" ? <button name="status" value="cancelled" className={btn}>Cancel</button> : <button name="status" value="booked" className={btn}>Restore</button>}
              </form>
            </li>
          );
        })}
      </ul>
    </>
  );
}
