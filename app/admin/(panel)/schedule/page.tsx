import { addSchedule, addTimeOff, deleteSchedule, deleteTimeOff, saveSettings, setDoctorActive } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";
import { WEEKDAY_NAMES, dateLabel, timeLabel, todayIST } from "@/lib/booking/time";
import { getSettings } from "@/lib/booking/data";
import { adminDb } from "@/lib/supabase/admin";

type Doc = { id: string; name: string; speciality: string; active: boolean;
  schedules: { id: string; weekday: number; start_time: string; end_time: string }[];
  time_off: { id: string; off_date: string; note: string | null }[] };
const btn = "rounded border-2 border-board/40 px-2.5 py-1 text-sm font-semibold hover:border-board";
const field = "rounded border-2 border-board/30 bg-white px-2 py-1.5";

export default async function Page() {
  await requireAdmin();
  const [settings, { data }] = await Promise.all([
    getSettings(),
    adminDb().from("doctors").select("id,name,speciality,active,schedules(id,weekday,start_time,end_time),time_off(id,off_date,note)").order("sort"),
  ]);
  const doctors = (data ?? []) as Doc[];
  const today = todayIST();

  return (
    <>
      <h1 className="mb-6 text-3xl!">Doctors and schedules</h1>
      <form action={saveSettings} className="mb-8 flex flex-wrap items-end gap-4 rounded-xl border-2 border-board/30 p-4">
        <label>Slot length (minutes)<br /><input name="slot" type="number" min={5} max={120} defaultValue={settings.slot_minutes} className={`${field} w-24`} /></label>
        <label>Days patients can book ahead<br /><input name="days" type="number" min={1} max={90} defaultValue={settings.days_ahead} className={`${field} w-24`} /></label>
        <button className={btn}>Save</button>
      </form>
      <div className="grid gap-6">
        {doctors.map((d) => {
          const rows = [...d.schedules].sort((a, b) => a.weekday - b.weekday || a.start_time.localeCompare(b.start_time));
          const off = [...d.time_off].filter((o) => o.off_date >= today).sort((a, b) => a.off_date.localeCompare(b.off_date));
          return (
            <section key={d.id} className="rounded-xl border-2 border-board/30 p-4">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <h2 className="mb-0! text-xl!">{d.name} <span className="text-base font-normal">{d.speciality}</span></h2>
                <span className={`rounded px-2 py-0.5 text-sm font-semibold ${d.active ? "bg-board/10 text-board" : "bg-alert/10 text-alert"}`}>
                  {d.active ? "Online booking on" : "Online booking off"}
                </span>
                <form action={setDoctorActive} className="ml-auto">
                  <input type="hidden" name="id" value={d.id} /><input type="hidden" name="active" value={String(!d.active)} />
                  <button className={btn}>{d.active ? "Turn off" : "Turn on"}</button>
                </form>
              </div>
              <h3 className="mb-1 text-base!">Weekly OPD hours</h3>
              {rows.length === 0 && <p className="mb-2 text-sm">None yet. Add at least one to let patients book.</p>}
              <ul className="mb-2">
                {rows.map((s) => (
                  <li key={s.id} className="flex items-center gap-3 py-1">
                    <span className="w-28">{WEEKDAY_NAMES[s.weekday]}</span>
                    <span>{timeLabel(s.start_time.slice(0, 5))} to {timeLabel(s.end_time.slice(0, 5))}</span>
                    <form action={deleteSchedule}><input type="hidden" name="id" value={s.id} /><button className={btn}>Remove</button></form>
                  </li>
                ))}
              </ul>
              <form action={addSchedule} className="mb-5 flex flex-wrap items-end gap-2">
                <input type="hidden" name="doctorId" value={d.id} />
                <label>Day<br /><select name="weekday" className={field}>{WEEKDAY_NAMES.map((n, i) => <option key={n} value={i}>{n}</option>)}</select></label>
                <label>From<br /><input name="start" type="time" required defaultValue="10:00" className={field} /></label>
                <label>To<br /><input name="end" type="time" required defaultValue="13:00" className={field} /></label>
                <button className={btn}>Add hours</button>
              </form>
              <h3 className="mb-1 text-base!">Days off</h3>
              <ul className="mb-2">
                {off.map((o) => (
                  <li key={o.id} className="flex items-center gap-3 py-1">
                    <span>{dateLabel(o.off_date)}{o.note && ` · ${o.note}`}</span>
                    <form action={deleteTimeOff}><input type="hidden" name="id" value={o.id} /><button className={btn}>Remove</button></form>
                  </li>
                ))}
              </ul>
              <form action={addTimeOff} className="flex flex-wrap items-end gap-2">
                <input type="hidden" name="doctorId" value={d.id} />
                <label>Date<br /><input name="date" type="date" min={today} required className={field} /></label>
                <label>Note (optional)<br /><input name="note" maxLength={100} className={field} /></label>
                <button className={btn}>Add day off</button>
              </form>
            </section>
          );
        })}
      </div>
    </>
  );
}
