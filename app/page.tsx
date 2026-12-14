import Link from "next/link";
import { CallButton, ghost, link, note, Rows, Section } from "@/components/ui";
import { DOCTORS, MAP, SPECIALITIES } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_.9fr] md:gap-12">
          <div>
            <h1>Orthopaedic and trauma care in Patel Nagar</h1>
            <p className="mt-[18px] mb-[26px] max-w-[34ch] text-xl">A 30-bed hospital near the Old Bus Stand, Ghaziabad.</p>
            <div className="flex flex-col gap-3 min-[421px]:flex-row min-[421px]:flex-wrap">
              <CallButton />
              <a className={ghost} href={MAP}>Get directions</a>
            </div>
          </div>
          <div className="rounded-[10px] border-[6px] border-ink bg-board p-2.5 text-white">
            <h2 className="m-0! px-3.5 py-2.5 text-xl!">Departments</h2>
            {SPECIALITIES.map((s) => (
              <Link key={s.id} href={`/specialities#${s.id}`} className="flex justify-between gap-3 border-t-2 border-white/35 p-3.5 text-xl font-semibold hover:bg-sign hover:text-ink focus-visible:bg-sign focus-visible:text-ink">
                <span>{s.name}</span>
                <span aria-hidden="true">&rsaquo;</span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
      <Section wash>
        <h2>Our doctors</h2>
        <Rows items={[...DOCTORS]} />
        <p className={note}>Consultation timings change. Call the hospital before you visit.</p>
        <p className={note}><Link className={link} href="/doctors">See all doctors</Link></p>
      </Section>
      <Section>
        <h2>At the hospital</h2>
        <p>Pathology lab, X-ray and pharmacy. <Link className={link} href="/facilities">See facilities</Link></p>
      </Section>
    </>
  );
}
