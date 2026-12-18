import BookingForm from "@/components/BookingForm";
import { CallButton, note, Section } from "@/components/ui";
import { getBookableDoctors, getSettings } from "@/lib/booking/data";
import { addDays, dateLabel, todayIST, weekdayOf } from "@/lib/booking/time";
import { PHONE } from "@/lib/site";
import { bookingEnabled } from "@/lib/supabase/admin";

export const metadata = { title: "Appointments" };
export const dynamic = "force-dynamic";

function ByPhone() {
  return (
    <>
      <p className={note}>Appointments are booked by phone. Tell the desk the doctor or department you need, and carry earlier reports and prescriptions with you.</p>
      <p className={note}><CallButton /></p>
    </>
  );
}

export default async function Page() {
  let content = <ByPhone />;
  if (bookingEnabled()) {
    try {
      const [settings, doctors] = await Promise.all([getSettings(), getBookableDoctors()]);
      const today = todayIST();
      const days = Array.from({ length: settings.days_ahead }, (_, i) => addDays(today, i))
        .map((date) => ({ date, weekday: weekdayOf(date), label: dateLabel(date) }));
      if (doctors.length)
        content = (
          <>
            <p className={`${note} mb-8`}>Pick a doctor, a day and a time. Carry earlier reports and prescriptions with you. To change or cancel, call {PHONE}.</p>
            <BookingForm doctors={doctors} days={days} phone={PHONE} />
          </>
        );
    } catch {
      // Database not ready: fall back to booking by phone rather than showing an error.
    }
  }
  return (
    <Section>
      <h1>Book an appointment</h1>
      {content}
    </Section>
  );
}
