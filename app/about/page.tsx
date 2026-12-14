import { note, Section } from "@/components/ui";
import { NAME } from "@/lib/site";

export const metadata = { title: "About" };

export default function Page() {
  return (
    <Section>
      <h1>About the hospital</h1>
      <p className={note}>{NAME} is a 30-bed multi-speciality hospital in Patel Nagar, Ghaziabad. Its departments are orthopaedics, cardiology, general medicine and ENT.</p>
    </Section>
  );
}
