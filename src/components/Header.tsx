"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { nav, site } from "@/lib/site";
import { BookButton } from "./BookButton";
import { Button } from "./Button";

/** White on dark: every page opens with a photograph or a dark band underneath it. */
export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const current = (href: string) => (path.startsWith(href) ? "page" : undefined);

  return (
    <header className="site-header on-dark fixed inset-x-0 top-0 z-20 text-white">
      <a
        href="#main"
        className="absolute left-4 top-3 z-10 -translate-y-24 bg-apricot px-4 py-3 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="site-bar wrap flex items-center justify-between gap-6">
        <Link href="/" className="site-name group flex min-h-11 items-center font-display text-2xl leading-none lg:text-[1.75rem]">
          {/* On hover the name warms to apricot and a line draws under it. */}
          <span className="bg-linear-to-r from-apricot to-apricot bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-1.5 transition-[background-size,color] duration-500 ease-lamp group-hover:bg-[length:100%_1px] group-hover:text-apricot motion-reduce:transition-none">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(item.href)}
              className="flex min-h-11 items-center underline decoration-transparent decoration-1 underline-offset-8 transition-colors duration-300 hover:decoration-white aria-[current=page]:decoration-apricot"
            >
              {item.label}
            </Link>
          ))}
          <BookButton className="site-book min-h-11! px-5!" />
        </nav>

        <button type="button" popoverTarget="menu" className="-mr-2 min-h-11 px-2 lg:hidden">
          Menu
        </button>
      </div>

      <div
        id="menu"
        ref={menu}
        popover="auto"
        className="on-dark fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-ink text-white"
      >
        <div className="wrap flex h-full flex-col pb-8">
          <div className="flex h-18 shrink-0 items-center justify-between">
            <span className="font-display text-2xl leading-none">{site.name}</span>
            <button type="button" popoverTarget="menu" popoverTargetAction="hide" className="-mr-2 min-h-11 px-2">
              Close
            </button>
          </div>
          <nav aria-label="Menu" className="mt-10 flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current(item.href)}
                onClick={() => menu.current?.hidePopover()}
                className="py-2 font-display text-5xl leading-tight aria-[current=page]:text-apricot"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto grid gap-3">
            <BookButton />
            <Button href={`tel:${site.phone.tel}`} variant="outline">
              Call {site.phone.display}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
