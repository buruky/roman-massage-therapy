import type { Metadata } from "next";
import { PageTop } from "@/components/PageTop";
import credits from "@/lib/photo-credits.json";

type Credit = {
  file: string;
  photographer: string;
  source: string;
  pageUrl: string;
  licence: string;
  licenceUrl: string;
};

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Who took the photographs on this website, and the licences they are used under.",
  robots: { index: false },
};

const list: Credit[] = credits;
const tapLink = "link inline-flex min-h-11 items-center";

/** "/images/deep-tissue.webp" becomes "deep tissue". */
const label = (file: string) => file.replace(/^.*\/|\.\w+$/g, "").replaceAll("-", " ");

export default function CreditsPage() {
  return (
    <>
      <PageTop title="Photo credits">
        <p className="mt-10 max-w-[46ch] text-lg md:text-xl">
          The photographs of the treatment rooms are the practice&apos;s own. The other photographs are listed here.
        </p>
      </PageTop>
      <ul className="wrap section grid gap-9 md:gap-6">
        {list.map((c) => (
          <li key={c.file} className="grid items-baseline gap-x-6 md:grid-cols-[42fr_33fr_25fr]">
            <span className="font-display text-[clamp(1.75rem,3.3vw,3.25rem)] leading-[1.1] first-letter:uppercase md:block">
              {label(c.file)}
            </span>
            <a href={c.pageUrl} className={tapLink}>{c.photographer}, {c.source}</a>
            <a href={c.licenceUrl} className={tapLink}>{c.licence}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
