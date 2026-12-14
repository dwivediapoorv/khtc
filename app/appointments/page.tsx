import { CallButton, note, Section } from "@/components/ui";

export const metadata = { title: "Appointments" };

export default function Page() {
  return (
    <Section>
      <h1>Book an appointment</h1>
      <p className={note}>Appointments are booked by phone. Tell the desk the doctor or department you need, and carry earlier reports and prescriptions with you.</p>
      <p className={note}><CallButton /></p>
    </Section>
  );
}
