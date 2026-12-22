import type { ReactNode } from "react";

/** Dark opening band of every inner page, so the white header always reads. */
export function PageTop({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="on-dark bg-ink text-white">
      <div className="wrap pt-36 pb-14 md:pt-52 md:pb-20">
        <h1 className="rise max-w-[14ch]">{title}</h1>
        {children}
      </div>
    </div>
  );
}
