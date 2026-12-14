import { CallButton, ghost, link, note, Section } from "@/components/ui";
import { ADDRESS, MAP } from "@/lib/site";

export const metadata = { title: "Emergency" };

export default function Page() {
  return (
    <Section>
      <h1>Emergency</h1>
      <p className={note}>Call the hospital, or dial 112 for emergency help anywhere in India. Do not wait for an appointment.</p>
      <p className={`${note} flex flex-wrap gap-3`}><CallButton /> <a className={ghost} href="tel:112">Call 112</a></p>
      <p className={note}>{ADDRESS}. <a className={link} href={MAP}>Get directions</a></p>
    </Section>
  );
}
