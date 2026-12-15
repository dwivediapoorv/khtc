import Image from "next/image";
import { Section } from "@/components/ui";

export const metadata = { title: "Gallery" };

// Add photos to public/gallery/ and list them here.
const PHOTOS = [
  { src: "/gallery/operation-theatre.jpg", width: 1440, height: 1080, caption: "Operation theatre", alt: "Surgical team at work in the operation theatre" },
];

export default function Page() {
  return (
    <Section>
      <h1>Gallery</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {PHOTOS.map((p) => (
          <figure key={p.src} className={PHOTOS.length === 1 ? "md:col-span-2" : ""}>
            <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(min-width: 1080px) 1040px, 100vw" className="h-auto w-full rounded-xl" />
            <figcaption className="mt-2 font-semibold">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
