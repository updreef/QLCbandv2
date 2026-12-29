import type { ReactNode } from "react";

/** Paginakop in posterstijl: stempel, gekleurde letters met paarse slagschaduw, intro. */
export default function PageHeader({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-14">
      <span className="qlc-stamp text-brand-tlbr -rotate-2 inline-block">{label}</span>
      <h1 className="qlc-poster-letters font-poster uppercase text-brand-gold text-6xl sm:text-8xl leading-[0.88] mt-4">{title}</h1>
      {children && <p className="text-brand-crm/75 max-w-2xl mt-5 text-base leading-relaxed">{children}</p>}
    </div>
  );
}
