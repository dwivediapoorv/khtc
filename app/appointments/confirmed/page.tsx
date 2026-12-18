import { notFound } from "next/navigation";
import { CallButton, note, Section } from "@/components/ui";
import { formatInstant } from "@/lib/booking/time";
import { store } from "@/lib/booking/store";
import { bookingEnabled } from "@/lib/supabase/admin";

export const metadata = { title: "Appointment booked" };
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref = "" } = await searchParams;
  if (!bookingEnabled() || !/^[A-Z0-9]{8}$/.test(ref)) notFound();
  const data = await store.byRef(ref);
  if (!data) notFound();
  const { date, time } = formatInstant(data.slot_start);
  return (
    <Section>
      <h1>Appointment booked</h1>
      <p className={`${note} text-xl`}>{data.doctor_name}<br />{date}, {time}</p>
      <p className={note}>Your reference is <strong className="font-display text-2xl tracking-wider">{ref}</strong>. Take a screenshot or note it down. We have not sent a message, so keep this page.</p>
      <p className={note}>To change or cancel, call the hospital.</p>
      <p className={note}><CallButton /></p>
    </Section>
  );
}
