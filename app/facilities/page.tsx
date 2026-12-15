import { Rows, Section } from "@/components/ui";

export const metadata = { title: "Facilities" };

export default function Page() {
  return (
    <Section>
      <h1>Facilities</h1>
      <Rows items={[["Inpatient beds", "30 beds for admitted patients."], ["Operation theatre", "For surgical procedures."], ["Pathology lab", "Laboratory tests."], ["X-ray", "X-ray imaging."], ["Pharmacy", "Medicines."]]} />
    </Section>
  );
}
