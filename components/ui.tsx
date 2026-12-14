import type { ReactNode } from "react";
import { PHONE, TEL } from "@/lib/site";

export const link = "text-board underline";
export const note = "mt-5 max-w-[65ch]";
export const ghost = "inline-block rounded border-2 border-board px-[18px] py-2 text-center font-bold text-board";

export function CallButton({ className = "inline-block", href = TEL, label = `Call ${PHONE}` }) {
  return <a href={href} className={`${className} rounded bg-alert px-[18px] py-2.5 text-center font-bold text-white`}>{label}</a>;
}

export function Section({ children, wash = false }: { children: ReactNode; wash?: boolean }) {
  return (
    <section className={`py-10 md:py-14 ${wash ? "bg-wash" : ""}`}>
      <div className="mx-auto max-w-[1080px] px-5">{children}</div>
    </section>
  );
}

export function Rows({ items }: { items: (readonly [string, ReactNode, string?])[] }) {
  return (
    <ul>
      {items.map(([title, body, id]) => (
        <li key={title} id={id} className="grid gap-x-8 gap-y-2 border-t-2 border-board py-5 md:grid-cols-[minmax(180px,1fr)_2fr]">
          <h3>{title}</h3>
          <div>{body}</div>
        </li>
      ))}
    </ul>
  );
}
