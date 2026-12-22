"use client";

import Link from "next/link";
import { useState } from "react";
import type { Treatment } from "@/lib/content";
import { Photo } from "./Photo";
import { TreatmentRows } from "./TreatmentRows";

/** Massage list. The tall photo at the left edge follows the row under the pointer or focus. */
export function TreatmentMenu({ treatments }: { treatments: Treatment[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:grid lg:grid-cols-[42fr_58fr]">
      <div className="fade-y relative -mt-hang mr-[12%] aspect-[5/4] lg:mr-0 lg:mb-hang lg:aspect-auto">
        {treatments.map(
          (t, i) =>
            t.image && (
              <div
                key={t.id}
                aria-hidden={i !== active}
                className={`absolute inset-0 transition-opacity duration-700 ease-lamp ${i === active ? "" : "opacity-0 max-lg:hidden"}`}
              >
                <Photo photo={t.image} className="h-full" />
              </div>
            ),
        )}
      </div>

      <div className="px-5 pt-14 md:px-12 lg:pt-24 lg:pb-[calc(var(--spacing-hang)+7rem)] lg:pl-20">
        <h2>Massage</h2>
        <p className="mt-4 mb-8 text-soft">
          Choose one to see free times, or{" "}
          <Link href="/treatments" className="link text-ink">
            read about each treatment
          </Link>
          .
        </p>
        <TreatmentRows treatments={treatments} onActive={setActive} />
      </div>
    </div>
  );
}
