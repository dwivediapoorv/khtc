"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
            <Image src="/logo.png" width={840} height={219} alt={NAME} priority className="h-auto w-[215px] max-w-full nav:w-[260px]" />
          </Link>
          <CallButton className="hidden nav:inline-block" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
            className="shrink-0 cursor-pointer rounded border-2 border-board px-4 py-2 font-bold text-board nav:hidden"
          >
            {open ? "Close" : "Menu"}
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
