import type { Treatment } from "@/lib/content";
import { bookTreatmentUrl, site } from "@/lib/site";

/** A list to choose from. A row opens the treatment's free times in Jane, or calls when it is not booked there. */
export function TreatmentRows({
  treatments,
  onActive,
}: {
  treatments: Treatment[];
  onActive?: (index: number) => void;
}) {
  return (
    <ul className="divide-y divide-current/15 border-y border-current/15">
      {treatments.map((t, i) => {
        const link = t.janeId
          ? { href: bookTreatmentUrl(t.janeId), target: "_blank", rel: "noopener" }
          : { href: `tel:${site.phone.tel}` };
        const detail = [t.minutes && `${t.minutes} min`, t.id === "microneedling" && "new clients"]
          .filter(Boolean)
          .join(", ");
        return (
          <li key={t.id}>
            <a
              {...link}
              onPointerEnter={onActive && (() => onActive(i))}
              onFocus={onActive && (() => onActive(i))}
              className="group -mx-3 flex min-h-16 items-center gap-4 px-3 py-2.5 transition-colors duration-200 hover:bg-current/6 md:gap-6"
            >
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block text-[1.125rem] font-medium md:text-[1.1875rem]">{t.name}</span>
                {detail && <span className="block text-[0.9375rem] opacity-75">{detail}</span>}
              </span>
              <span className={`shrink-0 tabular-nums ${t.price ? "text-[1.1875rem]" : "text-[0.9375rem] opacity-75"}`}>
                {t.price ? `$${t.price}` : "Ask for price"}
              </span>
              <span className="inline-flex h-10 w-[4.5rem] shrink-0 items-center justify-center border border-current/40 text-[0.9375rem] font-medium transition-colors duration-200 group-hover:border-apricot group-hover:bg-apricot group-hover:text-ink">
                {t.janeId ? "Book" : "Call"}
              </span>
              {t.janeId && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
