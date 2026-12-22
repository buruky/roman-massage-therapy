import type { Metadata } from "next";
import { BookButton } from "@/components/BookButton";
import { Button } from "@/components/Button";
import { PageTop } from "@/components/PageTop";
import { Photo } from "@/components/Photo";
import { photos } from "@/lib/content";
import { site } from "@/lib/site";

const { address, hours, phone } = site;

export const metadata: Metadata = {
  title: "Contact and directions",
  description: `${address.street}, ${address.city}, across from CF Chinook Centre. Open ${hours.days}, ${hours.time}. Call or text ${phone.display}, or book online.`,
};

export default function ContactPage() {
  return (
    <>
      <PageTop title="Call or text">
        <a
          href={`tel:${phone.tel}`}
          className="rise block w-fit pt-[0.08em] font-display text-[clamp(2.75rem,16vw,18rem)] leading-none tracking-[-0.02em] whitespace-nowrap text-apricot transition-colors duration-300 hover:text-white"
        >
          {phone.display}
        </a>
        <div className="mt-10 flex flex-col items-start gap-6 md:mt-14 md:flex-row md:items-center md:justify-between">
          <p className="text-lg md:text-xl">
            Open {hours.days}, {hours.time}.
          </p>
          <Button href={`sms:${phone.tel}`}>Send a text</Button>
        </div>
      </PageTop>

      <section className="wrap py-28 md:py-52">
        <h2 className="text-[clamp(3rem,9.6vw,10.5rem)]! leading-[1.02]! whitespace-pre-line">
          <a href={site.mapUrl} className="link decoration-2 underline-offset-[0.14em]!">
            {address.street.split(", ").join(",\n")}, {address.city}
          </a>
        </h2>
        <div className="mt-12 flex flex-col items-start gap-8 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p className="text-lg md:text-xl">Across from CF Chinook Centre.</p>
          <Button href={site.mapUrl} variant="dark">Get directions</Button>
        </div>
      </section>

      <section className="lg:grid lg:min-h-svh lg:grid-cols-[58fr_42fr]">
        <Photo photo={photos.roomLamp} className="aspect-[4/5] md:aspect-[4/3] lg:-mt-hang lg:mb-hang lg:ml-12 lg:aspect-auto" />
        <div className="flex flex-col justify-between gap-24 bg-shade px-5 py-24 md:px-12 lg:py-28">
          <div>
            <h2>How booking works</h2>
            <div className="mt-8 max-w-[44ch] space-y-5 text-lg">
              <p>
                You book and pay on Jane, a separate booking site. Choose a treatment there, then
                pick a time.
              </p>
              <p>
                If you are a new client and would like microneedling, book by phone at{" "}
                <a href={`tel:${phone.tel}`} className="link whitespace-nowrap">{phone.display}</a>.
              </p>
            </div>
            <BookButton variant="dark" className="mt-10" />
          </div>
          <ul className="font-display text-[min(1.75rem,7vw)] leading-tight lg:text-[clamp(1.5rem,2.6vw,2.5rem)]">
            {[{ name: site.email, url: `mailto:${site.email}` }, ...site.socials].map((l) => (
              <li key={l.name}>
                <a href={l.url} className="link inline-flex min-h-13 items-center">{l.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
