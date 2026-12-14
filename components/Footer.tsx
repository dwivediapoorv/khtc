import Link from "next/link";
import { ADDRESS, FACEBOOK, MAINTENANCE, MAP, NAME, PHONE, TEL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink py-10 text-white nav:mt-6">
      <div className="mx-auto grid max-w-[1080px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 px-5 [&_a]:underline">
        <div>
          <h3>{NAME}</h3>
          <p>{ADDRESS}</p>
        </div>
        <div>
          <h3>Phone</h3>
          <p><a href={TEL}>{PHONE}</a></p>
          <p><a href={MAP}>Get directions</a></p>
          <p><a href={FACEBOOK} target="_blank" rel="noopener">Facebook page</a></p>
        </div>
        <div>
          <h3>More</h3>
          {Object.entries(MAINTENANCE).map(([slug, title]) => (
            <p key={slug}><Link href={`/${slug}`}>{title}</Link></p>
          ))}
        </div>
      </div>
    </footer>
  );
}
