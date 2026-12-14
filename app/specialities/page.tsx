import { Rows, Section } from "@/components/ui";
import { SPECIALITIES } from "@/lib/site";

export const metadata = { title: "Specialities" };

export default function Page() {
  return (
    <Section>
      <h1>Specialities</h1>
      <Rows items={SPECIALITIES.map((s) => [s.name, s.text, s.id] as const)} />
    </Section>
  );
}
