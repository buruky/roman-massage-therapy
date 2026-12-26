"use client";

import { CaretDown } from "@phosphor-icons/react";
import { useState } from "react";
import { massages, facials } from "@/lib/content";
import { bookTreatmentUrl } from "@/lib/site";
import { Button } from "./Button";

const bookable = [...massages, ...facials].filter((t) => t.janeId);

/** Picks a treatment and opens its free times in Jane. */
export function BookingSentence() {
  const [id, setId] = useState(bookable[0].id);
  const chosen = bookable.find((t) => t.id === id)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[42fr_58fr] lg:items-end">
      <h2>Book a treatment</h2>
      <div>
        <p id="treatment-label" className="mb-2">Treatment</p>
        <div className="flex flex-col gap-3 md:flex-row">
          <button
            type="button"
            popoverTarget="treatment-list"
            aria-describedby="treatment-label"
            className="treatment-button flex min-h-14 flex-1 cursor-pointer items-center gap-4 border border-white/40 px-5 text-left text-lg leading-tight transition-colors hover:border-white"
          >
            <span className="flex-1">{chosen.name}</span>
            <span className="shrink-0 tabular-nums text-white/80">
              <span className="max-md:sr-only">{chosen.minutes} min, </span>{chosen.from && "from "}${chosen.price}
            </span>
            <CaretDown aria-hidden className="size-5 shrink-0" />
          </button>
          <Button href={bookTreatmentUrl(chosen.janeId!)} target="_blank" rel="noopener" className="min-h-14!">
            See free times<span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </div>
      </div>
      <div id="treatment-list" popover="auto" role="group" aria-label="Treatments" className="treatment-list">
        {bookable.map((t) => (
          <button
            key={t.id}
            type="button"
            popoverTarget="treatment-list"
            popoverTargetAction="hide"
            aria-current={t.id === id}
            onClick={() => setId(t.id)}
            className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-8 px-5 py-2 text-left text-lg leading-tight transition-colors hover:bg-shade focus-visible:-outline-offset-4 focus-visible:outline-accent! aria-[current=true]:bg-apricot"
          >
            {t.name}
            <span className="shrink-0 tabular-nums">{t.from && "from "}${t.price}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
