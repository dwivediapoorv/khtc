import { notFound } from "next/navigation";
import { link } from "@/components/ui";
import { MAINTENANCE, PHONE, TEL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(MAINTENANCE).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  return { title: MAINTENANCE[(await params).slug] };
}

export default async function Page({ params }: Props) {
  const title = MAINTENANCE[(await params).slug];
  if (!title) notFound();
  return (
    <div className="mx-auto max-w-[1080px] px-5 py-24 text-center">
      <h1>{title}</h1>
      <div className="my-6 inline-block rounded-lg border-4 border-ink bg-sign px-8 py-5">
        <h2 className="m-0!">Page under maintenance</h2>
      </div>
      <p>For help, call <a className={link} href={TEL}>{PHONE}</a>.</p>
    </div>
  );
}
