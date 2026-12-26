import type { Metadata } from "next";
import Link from "next/link";
import { PageTop } from "@/components/PageTop";
import { Photo } from "@/components/Photo";
import { facials, massages, photos, type Treatment } from "@/lib/content";
import { bookTreatmentUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Massage and facial prices",
  description:
    "Prices and lengths for massage and facials on Macleod Trail SW in Calgary, including deep tissue, relaxation, prenatal, microneedling, Hydrafacial and body scrubs.",
};

// Each massage has its own place in the layout: a new one in content.ts must also be placed here.
const [deepTissue, relaxation, therapeutic, hotStone, cupping, prenatal, lymphatic, under18] = massages;
const featured = facials.slice(0, 2);
const otherFacials = facials.slice(2);

const action = "link inline-flex min-h-11 items-center text-lg";

/** Price and minutes share the right edge, so prices line up down the page. */
function Entry({ t, big = false, className = "" }: { t: Treatment; big?: boolean; className?: string }) {
  const size = big ? "text-[min(9vw,2.5rem)] leading-none md:text-[clamp(2.5rem,5vw,4.75rem)]" : "text-[clamp(2.1rem,2.8vw,2.9rem)] leading-[1.05]";
  return (
    <article id={t.id} className={`${big ? "" : "max-w-[32rem]"} ${className}`}>
      <div className="flex items-baseline justify-between gap-3 md:gap-6">
        <h3 className={size}>{t.name}</h3>
        {t.price && (
          <p className={`shrink-0 font-display tabular-nums ${size}`}>
            {t.from && <span className="text-base md:text-lg">from </span>}${t.price}
          </p>
        )}
      </div>
      <div className="mt-5 flex justify-between gap-8 text-lg leading-snug">
        <p className="max-w-[34ch]">{t.text}</p>
        {t.minutes && <p className="shrink-0">{t.minutes} min</p>}
      </div>
      {t.note && <p className="mt-4 text-lg leading-snug">{t.note}</p>}
      <p className="mt-3 flex flex-wrap items-center gap-x-6">
        {t.janeId ? (
          <a href={bookTreatmentUrl(t.janeId)} target="_blank" rel="noopener" className={action}>
            See free times<span className="sr-only"> for {t.name} (opens in a new tab)</span>
          </a>
        ) : (
          <>
            {!t.price && <span className="text-lg">Ask for price</span>}
            <a href={`tel:${site.phone.tel}`} className={action}>
              {t.price ? `Call ${site.phone.display}` : "Call"}
              <span className="sr-only"> about {t.name}</span>
            </a>
            {!t.price && (
              <a href={`sms:${site.phone.tel}`} className={action}>
                Text<span className="sr-only"> about {t.name}</span>
              </a>
            )}
          </>
        )}
      </p>
    </article>
  );
}

export default function TreatmentsPage() {
  return (
    <>
      <PageTop title="Massage and facial prices" />

      <section id="massage">
        {/* Two pictures at one height, wide then narrow, each above its own treatment. */}
        <div className="grid lg:grid-cols-[32fr_34fr_34fr]">
          <Photo
            photo={deepTissue.image!}
            priority
            className="aspect-[5/4] lg:col-span-2 lg:aspect-auto lg:h-[min(82svh,54rem)]"
          />
          <h2 className="px-5 pt-16 md:px-12 lg:row-start-2 lg:py-28">Massage</h2>
          <Entry t={deepTissue} className="mx-5 pt-12 pb-16 md:mx-12 lg:row-start-2 lg:mx-0 lg:py-28 lg:pr-14" />
          <Photo
            photo={relaxation.image!}
            className="ml-[24%] aspect-[4/5] lg:col-start-3 lg:row-start-1 lg:ml-0 lg:aspect-auto"
          />
          <Entry t={relaxation} className="mx-5 pt-10 pb-20 md:mx-12 lg:row-start-2 lg:mx-0 lg:py-28 lg:pr-12" />
        </div>

        <div className="grid lg:grid-cols-[42fr_58fr]">
          <Photo
            photo={therapeutic.image!}
            className="aspect-square md:aspect-[4/3] lg:order-2 lg:-mb-hang lg:aspect-auto lg:h-[min(100svh,64rem)]"
          />
          <Entry t={therapeutic} className="mx-5 pt-10 pb-20 md:mx-12 lg:mr-16 lg:self-end lg:pb-24" />
        </div>

        <div className="on-dark bg-ink text-white">
          <div className="grid lg:grid-cols-[42fr_58fr]">
            <p className="mx-5 max-w-[26ch] pt-20 pb-16 font-display text-[clamp(2.1rem,2.8vw,2.9rem)] leading-[1.1] text-balance md:mx-12 lg:col-start-2 lg:mx-0 lg:pt-[calc(var(--spacing-hang)+6rem)] lg:pb-28">
              Add hot stone or cupping to a deep tissue, relaxation or prenatal massage when you
              book. Each is 60 minutes, $140.
            </p>
            <div className="ml-[12%] grid h-80 grid-cols-[2fr_3fr] md:h-[32rem] lg:mr-12 lg:-mb-hang lg:order-last lg:col-span-2 lg:h-[min(90svh,60rem)] lg:grid-cols-[42fr_58fr]">
              <Photo photo={hotStone.image!} />
              <Photo photo={cupping.image!} />
            </div>
            <Entry t={hotStone} className="mx-5 pt-12 md:mx-12 lg:mr-16 lg:pt-0 lg:pb-24" />
            <Entry t={cupping} className="mx-5 pt-14 pb-20 md:mx-12 lg:mx-0 lg:pt-0 lg:pb-24" />
          </div>
        </div>

        {/* Three treatments between two tall pictures. */}
        <div className="grid grid-cols-2 pt-16 lg:grid-cols-[31fr_38fr_31fr] lg:pt-[calc(var(--spacing-hang)+5rem)] lg:pb-[calc(var(--spacing-hang)+5rem)]">
          <Photo photo={{ ...prenatal.image!, position: "28% 50%" }} className="aspect-[2/3] lg:aspect-auto" />
          <Photo photo={{ ...lymphatic.image!, position: "68% 50%" }} className="aspect-[2/3] lg:order-last lg:aspect-auto" />
          <div className="col-span-2 grid gap-14 px-5 py-16 md:px-12 lg:col-span-1 lg:gap-16 lg:px-14 lg:py-0">
            <Entry t={prenatal} />
            <Entry t={lymphatic} />
            <Entry t={under18} />
          </div>
        </div>
      </section>

      <section id="facials" className="on-dark bg-wine text-white">
        <div className="lg:grid lg:grid-cols-[58fr_42fr]">
          <div className="flex flex-col gap-16 px-5 py-20 md:px-12 lg:justify-between lg:gap-32 lg:py-28 lg:pr-20">
            <h2 className="text-[clamp(3.6rem,8.6vw,8.5rem)]!">Facials and body care</h2>
            <div className="grid gap-16 lg:gap-24">
              {featured.map((t) => (
                <Entry key={t.id} t={t} big />
              ))}
            </div>
          </div>
          <Photo photo={photos.neck} className="aspect-[4/5] md:aspect-[4/3] lg:-mt-hang lg:mr-12 lg:aspect-auto lg:min-h-svh" />
        </div>
        <div className="wrap grid max-w-none! gap-x-10 gap-y-14 py-20 lg:grid-cols-2 lg:gap-y-16 lg:py-32 xl:grid-cols-3">
          {otherFacials.map((t) => (
            <Entry key={t.id} t={t} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Link
            href="/before-and-after"
            className="link block max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.1]"
          >
            What to do before and after your visit
          </Link>
        </div>
      </section>
    </>
  );
}
