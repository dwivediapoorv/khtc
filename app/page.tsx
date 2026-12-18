import Link from "next/link";
import DoctorCards from "@/components/DoctorCards";
import SpecialityCards from "@/components/SpecialityCards";
import { CallButton, ghost, link, note, Section } from "@/components/ui";
import { MAP } from "@/lib/site";
import { bookingEnabled } from "@/lib/supabase/admin";

export default function Home() {
  return (
    <>
      <Section>
        <h1>Orthopaedic and trauma care in Patel Nagar</h1>
        <p className="mt-[18px] mb-[26px] max-w-[34ch] text-xl">A 30-bed hospital near the Old Bus Stand, Ghaziabad.</p>
        <div className="flex flex-col gap-3 min-[421px]:flex-row min-[421px]:flex-wrap">
          <CallButton />
          {bookingEnabled() && <Link className={ghost} href="/appointments">Book appointment</Link>}
          <a className={ghost} href={MAP}>Get directions</a>
        </div>
      </Section>
      <Section>
        <SpecialityCards />
      </Section>
      <Section wash>
        <DoctorCards />
        <p className={note}>Consultation timings change. Call the hospital before you visit.</p>
      </Section>
      <Section>
        <h2>At the hospital</h2>
        <p>Operation theatre, pathology lab, X-ray and pharmacy. <Link className={link} href="/facilities">See facilities</Link></p>
      </Section>
    </>
  );
}
