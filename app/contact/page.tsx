import { link, Rows, Section } from "@/components/ui";
import { ADDRESS, FACEBOOK, MAP, NAME, PHONE, TEL } from "@/lib/site";

export const metadata = { title: "Contact" };

export default function Page() {
  return (
    <Section>
      <h1>Contact us</h1>
      <Rows items={[
        ["Address", <>{ADDRESS}<br /><a className={link} href={MAP}>Get directions</a></>],
        ["Phone", <a key="tel" className={link} href={TEL}>{PHONE}</a>],
        ["Facebook", <a key="fb" className={link} href={FACEBOOK} target="_blank" rel="noopener">{NAME} on Facebook</a>],
      ]} />
    </Section>
  );
}
