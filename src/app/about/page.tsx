import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { photos, story } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${site.owner}`,
  description: `${site.owner} offers massage therapy and facials on Macleod Trail SW in Calgary. Read why they started, where they trained and what the treatment space is like.`,
};

export default function AboutPage() {
  const [trust, confidence] = story.body;

  return (
    <>
      <section className="on-dark flex flex-col bg-ink text-white lg:grid lg:min-h-svh lg:grid-cols-[58fr_42fr]">
        <div className="wrap flex flex-col justify-end pt-10 pb-20 lg:pt-40 lg:pr-6 lg:pb-12 lg:pl-[max(3rem,calc(50vw-57rem))]">
          <h1 className="rise lg:text-[clamp(5.5rem,10vw,11rem)]!">I’m Stiroman Tesfamichael</h1>
          <p className="mt-8 max-w-[44ch] text-lg md:mt-10 md:text-xl">{story.statement}</p>
          <div className="mt-8 grid max-w-[60ch] gap-4 text-lg leading-snug">
            {story.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        {/* Starts below the header, so the bar never covers the face. */}
        <div className="pt-[clamp(4.75rem,7.5vw,7rem)] max-lg:order-first">
          <Photo photo={photos.stiroman} priority className="h-[64svh] lg:h-full" />
        </div>
      </section>

      <section className="wrap py-28 md:py-52">
        <h2 className="max-w-[21ch] text-[clamp(2.6rem,7.4vw,7.5rem)]! leading-[1.02]!">{trust}</h2>
        <p className="mt-12 max-w-[40ch] text-lg md:mt-20 md:text-xl lg:ml-[58%]">{confidence}</p>
      </section>

      <section className="on-dark bg-wine text-white">
        <div className="wrap pt-24 pb-[calc(var(--spacing-hang)+5rem)] md:pt-40 md:pb-[calc(var(--spacing-hang)+7rem)]">
          <h2>Where I trained</h2>
          <dl className="mt-14 grid gap-10 md:mt-20 md:gap-12">
            {story.training.map((t) => (
              <div key={t.field} className="grid gap-3 lg:grid-cols-[42fr_58fr] lg:items-baseline">
                <dt className="text-lg md:text-xl">{t.field}</dt>
                <dd className="font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-none">
                  {t.place}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pt-24 pb-5 md:pt-40 md:pb-12 lg:grid lg:grid-cols-[52fr_42fr] lg:gap-[5vw]">
        <Photo photo={photos.roomBrown} className="aspect-[4/5] -mt-[calc(var(--spacing-hang)+6rem)] max-lg:mr-5 md:-mt-[calc(var(--spacing-hang)+10rem)] md:max-lg:mr-12 lg:self-start" />
        <div className="flex flex-col justify-between gap-16 pt-14 lg:pt-32">
          <div className="px-5 md:px-12 lg:px-0">
            <h2>The space</h2>
            <p className="mt-8 max-w-[36ch] text-lg md:text-xl">
              You will find me in Suite 430, with a big window, a warm salt lamp and a soft blanket
              on the table.
            </p>
          </div>
          <Photo photo={photos.roomTray} className="aspect-[4/3] max-lg:ml-5 md:max-lg:ml-12" />
        </div>
      </section>
      <Photo photo={photos.roomPurple} className="aspect-[4/5] md:aspect-[2/1]" />
    </>
  );
}
