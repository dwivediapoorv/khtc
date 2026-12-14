import { CallButton, note, Rows, Section } from "@/components/ui";
import { DOCTORS } from "@/lib/site";

export const metadata = { title: "Doctors" };

export default function Page() {
  return (
    <Section>
      <h1>Doctors</h1>
      <Rows items={[...DOCTORS]} />
      <p className={note}>Consultation timings change. Call the hospital before you visit.</p>
      <p className={note}><CallButton /></p>
    </Section>
  );
}
