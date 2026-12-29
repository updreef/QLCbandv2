import Link from "next/link";

/** Afsluiter onderaan een pagina: boeken in één klik. */
export default function BoekStrook({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <div className="relative overflow-hidden mt-24 bg-brand-pm border border-brand-crm/15 shadow-[12px_12px_0_0_#201c26] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div className="qlc-halftone absolute inset-0 opacity-20 pointer-events-none" aria-hidden />
      <div className="relative">
        <h2 className="qlc-poster-letters-dark font-poster uppercase text-brand-crm text-5xl sm:text-6xl leading-[0.9]">{title}</h2>
        <p className="text-brand-crm/85 max-w-xl mt-4 leading-relaxed">{text}</p>
      </div>
      <Link href="/boek-ons" className="relative shrink-0 text-center font-poster uppercase text-xl tracking-wider px-8 py-3.5 bg-brand-gold text-brand-base3 border-2 border-brand-gold hover:bg-transparent hover:text-brand-gold transition-colors">
        {button}
      </Link>
    </div>
  );
}
