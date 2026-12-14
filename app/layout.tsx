import type { Metadata } from "next";
import "@fontsource/anek-latin/700.css";
import "@fontsource/anek-latin/800.css";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { CallButton } from "@/components/ui";
import { NAME, PHONE } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: NAME, template: `%s | ${NAME}` },
  description: `${NAME}, Patel Nagar, Ghaziabad. Call ${PHONE}.`,
  robots: { index: false, follow: false }, // remove once the hospital approves
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:bg-white focus:p-2">Skip to content</a>
        <div className="bg-sign px-4 py-1.5 text-center text-[0.8rem] leading-snug nav:text-sm">
          Draft website, awaiting hospital approval. Please confirm details by phone.
        </div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="sticky bottom-0 border-t-2 border-board bg-white px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] nav:hidden">
          <CallButton className="block" />
        </div>
      </body>
    </html>
  );
}
