import Link from "next/link";
import { nav, site } from "@/lib/site";
import { BookingSentence } from "./BookingSentence";

export function Footer() {
  const { address, hours, phone } = site;
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap pt-24 pb-28 md:pt-40 lg:pb-10">
        <BookingSentence />

        <div className="mt-24 grid md:mt-40 gap-10 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <p className="font-display text-2xl leading-none">{site.name}</p>
            <p className="mt-2 max-w-[28ch] text-white/80">{site.tagline}</p>
          </div>
          <address className="not-italic">
            <a href={site.mapUrl} className="link">
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </a>
            <p className="mt-3">
              {hours.days}
              <br />
              {hours.time}
            </p>
          </address>
          <ul className="-mt-2.5">
            <li>
              <a href={`tel:${phone.tel}`} className="link inline-flex min-h-11 items-center">{phone.display}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center">{site.email}</a>
            </li>
            {site.socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} className="link inline-flex min-h-11 items-center">{s.name}</a>
              </li>
            ))}
          </ul>
          <ul className="-mt-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link inline-flex min-h-11 items-center">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 flex flex-col gap-3 text-sm text-white/80 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.{" "}
            <Link href="/credits" className="link inline-flex min-h-11 items-center">Photo credits</Link>
          </p>
          <span className="text-xs opacity-70 hover:opacity-100">
            Site by{" "}
            <a href="https://www.bkwebstudios.com" target="_blank" rel="noopener nofollow" className="underline underline-offset-2">
              BK Web Studios
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
