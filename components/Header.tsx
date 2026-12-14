"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { NAME, NAV } from "@/lib/site";
import { CallButton } from "./ui";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="border-b-4 border-board">
      <div className="mx-auto max-w-[1080px] px-5">
        <div className="flex items-center justify-between gap-3 py-2.5 nav:pt-3.5">
          <Link href="/" onClick={() => setOpen(false)} className="min-w-0">
            <Image src="/logo.png" width={840} height={219} alt={NAME} priority className="h-auto w-[170px] max-w-full nav:w-[210px]" />
          </Link>
          <CallButton className="hidden nav:inline-block" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 shrink-0 cursor-pointer place-items-center text-board nav:hidden"
          >
            {open ? <HiX aria-hidden="true" className="size-7" /> : <HiMenu aria-hidden="true" className="size-7" />}
          </button>
        </div>
        <nav id="nav" aria-label="Main" className={`${open ? "block" : "hidden"} pb-2.5 nav:flex nav:flex-wrap nav:gap-x-5`}>
          {NAV.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={path === href ? "page" : undefined}
              className="block border-l-4 border-transparent py-2.5 pl-3 aria-[current=page]:border-alert nav:border-b-[3px] nav:border-l-0 nav:p-0 nav:hover:border-alert"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
