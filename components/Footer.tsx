import Image from "next/image";
import Link from "next/link";
import { FaFacebook } from "react-icons/fa";
import { ADDRESS, FACEBOOK, MAINTENANCE, MAP, NAME, PHONE, TEL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink py-10 text-white nav:mt-6">
      <div className="mx-auto grid max-w-[1080px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 px-5 [&_a]:underline">
        <div>
          <Link href="/" className="mb-3 inline-block rounded-md bg-white p-2">
            <Image src="/logo.png" width={840} height={219} alt={NAME} className="h-auto w-[200px]" />
          </Link>
          <p>{ADDRESS}</p>
        </div>
        <div>
          <h3>Phone</h3>
          <p><a href={TEL}>{PHONE}</a></p>
          <p><a href={MAP}>Get directions</a></p>
          <a href={FACEBOOK} target="_blank" rel="noopener" aria-label="Facebook page" className="mt-2 inline-grid size-11 place-items-center">
            <FaFacebook aria-hidden="true" className="size-8" />
          </a>
        </div>
        <div>
          <h3>More</h3>
          {Object.entries(MAINTENANCE).map(([slug, title]) => (
            <p key={slug}><Link href={`/${slug}`}>{title}</Link></p>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-[1080px] border-t border-white/25 px-5 pt-5 text-sm">
        Website built and managed by{" "}
        <a href="https://rareinput.com" target="_blank" rel="noopener" className="font-semibold underline">Rare Input</a>
      </p>
    </footer>
  );
}
