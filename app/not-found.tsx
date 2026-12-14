import Link from "next/link";
import { link, note, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section>
      <h1>Page not found</h1>
      <p className={note}><Link className={link} href="/">Go to the home page</Link></p>
    </Section>
  );
}
