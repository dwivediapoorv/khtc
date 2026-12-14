import Image from "next/image";
import Link from "next/link";
import { DOCTOR_PHOTOS, DOCTORS, TEL } from "@/lib/site";
import { link } from "./ui";

// Swipeable row on phones (CSS scroll snap, no JavaScript); a grid on wider screens.
export default function DoctorCards() {
  return (
    <>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="mb-0!">Meet our doctors</h2>
        <Link href="/doctors" className={`${link} shrink-0 font-semibold`}>View all</Link>
      </div>
      <ul tabIndex={0} aria-label="Doctors" className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {DOCTORS.map(([name, details]) => {
          const cut = details.indexOf(". ");
          const initials = name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("");
          const photo = DOCTOR_PHOTOS[name];
          return (
            <li key={name} className="flex w-[68%] max-w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-board/20 bg-white md:w-auto md:max-w-none">
              <div className="relative grid aspect-square place-items-center bg-board/10">
                {photo ? (
                  <Image src={photo} alt={name} fill sizes="260px" className="object-cover object-top" />
                ) : (
                  <span aria-hidden="true" className="font-display text-5xl font-extrabold text-board">{initials}</span>
                )}
              </div>
              <div className="grow p-4">
                <h3>{name}</h3>
                <p className="font-semibold text-board">{details.slice(0, cut)}</p>
                <p className="text-sm leading-snug">{details.slice(cut + 2)}</p>
              </div>
              <a href={TEL} aria-label={`Call to book an appointment with ${name}`} className="bg-board py-3 text-center font-bold text-white">
                Call to book
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
