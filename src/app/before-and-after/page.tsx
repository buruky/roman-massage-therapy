import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageTop } from "@/components/PageTop";
import { Photo } from "@/components/Photo";
import { care, photos } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Care guide: what to do before and after",
  description:
    "Simple instructions for before and after a massage or facial: what to wear, what to avoid, and how to look after yourself when you get home.",
};

const columns = "lg:grid lg:grid-cols-[42fr_58fr]";
const heading = "mb-12 text-[clamp(3.4rem,7.4vw,7.25rem)] leading-[0.95] md:mb-16";
/** Keeps the text in every band on the same left edge as the text beside the towels. */
const inset = "lg:pl-18";

function Instructions({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-8 font-display text-[clamp(2.1rem,1.35rem+2.9vw,4.5rem)] leading-[1.06] md:gap-12">
      {items.map((item) => (
        <li key={item} className="max-w-[22ch] text-pretty">
          {/* Keeps the hours on one line. */}
          {item.replace("24 to 48 hours", "24\u00a0to\u00a048\u00a0hours")}
        </li>
      ))}
    </ul>
  );
}

/** Wine always means "after". */
function After({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="on-dark bg-wine text-white">
      <div className={`wrap py-24 md:py-40 ${columns}`}>
        <h2 className={`${heading} text-apricot`}>{title}</h2>
        <div className={inset}>
          <Instructions items={items} />
        </div>
      </div>
    </div>
  );
}

export default function BeforeAndAfterPage() {
  return (
    <>
      <PageTop title="What to do before and after">
        <div className="mt-10 mb-hang flex flex-col gap-x-16 gap-y-6 text-lg md:mt-14 md:flex-row md:items-center md:justify-between md:text-xl">
          <p className="max-w-[46ch]">
            Instructions for massage and facial clients. Read one part before you come in and the
            other when you get home.
          </p>
          <ul className="flex gap-8">
            <li>
              <a href="#massage" className="link inline-flex min-h-11 items-center">Massage</a>
            </li>
            <li>
              <a href="#facials" className="link inline-flex min-h-11 items-center">Facials</a>
            </li>
          </ul>
        </div>
      </PageTop>

      <section id="massage" aria-label="Massage">
        <div className={columns}>
          <Photo photo={photos.towels} className="-mt-hang mr-[12%] aspect-[5/4] lg:mr-0 lg:mb-hang lg:aspect-auto" />
          <div className="px-5 py-20 md:px-12 md:py-32 lg:pl-20">
            <h2 className={`${heading} text-accent`}>Before a massage</h2>
            <Instructions items={care.massage.before} />
          </div>
        </div>
        <After title="After a massage" items={care.massage.after} />
      </section>

      <Photo
        photo={{ ...photos.neck, position: "50% 70%" }}
        className="-mt-hang ml-[12%] h-[60svh] md:h-[90svh] lg:mr-12 lg:ml-[42%]"
      />

      <section id="facials" aria-label="Facials">
        <div className={`wrap section ${columns}`}>
          <h2 className={`${heading} text-accent`}>Before a facial</h2>
          <div className={inset}>
            <Instructions items={care.facial.before} />
          </div>
        </div>
        <After title="After a facial" items={care.facial.after} />
      </section>

      <section className="section">
        <div className={`wrap ${columns}`}>
          <h2 className="mb-10 max-w-[12ch]">Ask first if you have a health issue</h2>
          <div className={inset}>
            <p className="max-w-[44ch] text-xl">
              Call or text {site.phone.display} before your appointment. For a massage, please also
              bring a doctor&apos;s note that gives permission.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`tel:${site.phone.tel}`} variant="dark">
                Call {site.phone.display}
              </Button>
              <Button href={`sms:${site.phone.tel}`} variant="outline">
                Send a text
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
