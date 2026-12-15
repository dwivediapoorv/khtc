import Link from "next/link";
import { FaBone, FaEarListen, FaHeartPulse, FaStethoscope } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { SPECIALITIES } from "@/lib/site";
import { link } from "./ui";

const ICONS: Record<string, IconType> = {
  orthopaedics: FaBone,
  cardiology: FaHeartPulse,
  "general-medicine": FaStethoscope,
  ent: FaEarListen,
};

export default function SpecialityCards() {
  return (
    <>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="mb-0!">Specialities</h2>
        <Link href="/specialities" className={`${link} shrink-0 font-semibold`}>View all</Link>
      </div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {SPECIALITIES.map((s) => {
          const Icon = ICONS[s.id] ?? FaStethoscope;
          return (
            <li key={s.id}>
              <Link href={`/specialities#${s.id}`} className="flex h-full flex-col items-center gap-3 rounded-2xl bg-white px-3 py-6 text-center font-semibold leading-snug shadow-[0_4px_20px_rgb(6_21_74/0.1)] hover:shadow-[0_6px_24px_rgb(6_21_74/0.2)]">
                <span className="grid size-16 place-items-center rounded-full bg-board/10 text-board">
                  <Icon aria-hidden="true" className="size-8" />
                </span>
                {s.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
