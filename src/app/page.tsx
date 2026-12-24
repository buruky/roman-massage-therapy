import Link from "next/link";
import type { CSSProperties } from "react";
import { BookButton } from "@/components/BookButton";
import { Button } from "@/components/Button";
import { Photo } from "@/components/Photo";
import { TreatmentMenu } from "@/components/TreatmentMenu";
import { TreatmentRows } from "@/components/TreatmentRows";
import { care, facials, massages, photos, story } from "@/lib/content";
import { basePath, site } from "@/lib/site";

export default function Home() {
  const words = story.statement.split(" ");

  return (
    <>
      <section className="on-dark relative flex h-svh min-h-[36rem] items-end overflow-hidden bg-ink text-white">
        <picture>
          <source media="(min-aspect-ratio: 1/1)" srcSet={`${basePath}/images/hero-wide.webp`} />
          <img
            src={`${basePath}/images/hero-tall.webp`}
            alt={photos.hero.alt}
            fetchPriority="high"
            className="lamp-up absolute inset-0 size-full object-cover object-[50%_40%] landscape:object-[50%_85%]"
          />
        </picture>
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 via-45% to-ink/10 to-80%" />
        {/* Keeps the white header readable over lit skin. */}
        <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-ink/85 to-transparent" />
        <div className="wrap relative pb-24 lg:pb-12">
          <h1 className="rise">Massage and facials in Calgary</h1>
          <div className="mt-7 flex flex-col gap-6 md:mt-9 md:flex-row md:items-center md:justify-between">
            <p className="text-lg md:text-xl">
              Macleod Trail SW, across from CF Chinook Centre. Relaxation massage, 60 minutes, $115.
            </p>
            <BookButton className="hidden! shrink-0 lg:inline-flex!" />
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap py-28 md:py-52">
          <p className="read-along max-w-[24ch] font-display text-[clamp(2.4rem,6.2vw,6.25rem)] leading-[1.04] text-balance">
            {words.map((word, i) => (
              <span key={i} style={{ "--i": i / words.length } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
          <p className="mt-10 text-lg">
            {site.owner}.{" "}
            <Link href="/about" className="link inline-flex min-h-11 items-center">
              Read my story
            </Link>
          </p>
        </div>
      </section>

      <section className="pb-24 lg:pb-0">
        <TreatmentMenu treatments={massages} />
      </section>

      <section className="on-dark bg-wine text-white lg:grid lg:min-h-[84svh] lg:grid-cols-[48fr_52fr]">
        <div className="wrap flex flex-col justify-center gap-10 py-20 lg:max-w-none lg:py-28 lg:pl-[max(3rem,calc(50vw-57rem))]">
          <h2>Facials</h2>
          <TreatmentRows treatments={facials} />
        </div>
        <Photo photo={photos.face} className="fade-y -mb-hang ml-[12%] aspect-[4/5] md:aspect-[4/3] lg:-mt-hang lg:mr-12 lg:ml-0 lg:aspect-auto" />
      </section>

      <section className="pt-[calc(var(--spacing-hang)+6rem)] pb-12 md:pt-[calc(var(--spacing-hang)+9rem)] md:pb-20">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[42fr_58fr]">
            <h2>The rooms</h2>
            <p className="max-w-[34ch] font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight">
              Two treatment rooms in Suite 430, each with a big window. One looks across to CF
              Chinook Centre.
            </p>
          </div>
          {/* One wide, one narrow, at one height. */}
          <div className="mt-14 grid grid-cols-[3fr_2fr] gap-2 max-md:h-72 md:mt-24 md:h-[clamp(24rem,46vw,46rem)] md:grid-cols-[42fr_58fr] md:gap-5">
            <Photo photo={photos.roomWindow} className="max-md:order-2" />
            <Photo photo={photos.roomLamp} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 mask-[linear-gradient(transparent,black_35%,black_65%,transparent)]"
        >
          <Photo photo={{ ...photos.linen, alt: "" }} className="h-full" />
          <div className="absolute inset-0 bg-ground/60" />
        </div>
        <div className="wrap relative grid gap-14 py-28 md:py-48 lg:grid-cols-[42fr_58fr]">
          <div>
            <h2 className="max-w-[9ch]">Before your visit</h2>
            <Link href="/before-and-after" className="link mt-8 inline-flex min-h-11 items-center text-lg">
              Read the care guide
            </Link>
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            {(["massage", "facial"] as const).map((kind) => (
              <div key={kind}>
                <h3>{kind === "massage" ? "Massage" : "Facial"}</h3>
                <ul className="mt-5 grid gap-4 text-lg leading-snug">
                  {care[kind].before.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[42fr_58fr]">
          <h2>Find us</h2>
          <div>
            <address className="font-display text-[clamp(2rem,4.2vw,4rem)] leading-[1.08] not-italic">
              <a href={site.mapUrl} className="link decoration-1">
                {site.address.street}, {site.address.city}
              </a>
            </address>
            <p className="mt-8 text-xl">
              {site.hours.days}, {site.hours.time}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.mapUrl} variant="dark">
                Get directions
              </Button>
              <Button href={`tel:${site.phone.tel}`} variant="outline">
                Call {site.phone.display}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
