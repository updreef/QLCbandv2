import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { datumVolgt, liveMoments, type Show } from "../../data";
import PageHeader from "../PageHeader";
import BoekStrook from "../BoekStrook";
import LiveClips from "../LiveClips";

const MONTHS = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

function ShowRij({ show }: { show: Show }) {
  const [jaar, maand, dag] = show.date.split("-").map(Number);
  const plek = [show.location, show.city].filter(Boolean).join(", ");
  return (
    <Link
      href={`/optredens/${show.slug}`}
      className="group grid grid-cols-[84px_1fr] md:grid-cols-[120px_300px_1fr] bg-brand-base2 border border-brand-crm/15 hover:border-brand-gold transition-colors"
    >
      <div className="bg-brand-pm text-brand-crm flex flex-col items-center justify-center py-5">
        <span className="font-poster text-5xl md:text-6xl leading-none text-brand-gold">{dag}</span>
        <span className="font-stamp uppercase text-sm tracking-[0.15em] mt-1">{MONTHS[maand - 1]}</span>
        <span className="font-stamp text-xs text-brand-crm/75">{jaar}</span>
      </div>
      <div className="hidden md:block overflow-hidden min-h-[190px] relative">
        <img src={show.image} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-5 md:p-7 flex flex-col justify-center">
        <h3 className="font-poster uppercase text-brand-crm text-3xl md:text-4xl leading-none">{show.title}</h3>
        {plek && (
          <p className="font-stamp text-xs text-brand-tlbr mt-2 flex items-start gap-1.5"><MapPin className="w-3.5 h-3.5 shrink-0" /> {plek}</p>
        )}
        <p className="text-brand-crm/75 text-sm sm:text-base leading-relaxed mt-3 line-clamp-2 max-w-2xl">{show.description}</p>
        <span className="font-poster uppercase tracking-wider text-brand-gold text-lg mt-3 inline-flex items-center gap-2">
          Bekijk de show <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}

export default function Optredens({ shows }: { shows: Show[] }) {
  const komend = shows.filter((s) => s.status === "upcoming").reverse();
  const gespeeld = shows.filter((s) => s.status === "past");

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <PageHeader label="Live" title="Optredens">
          Van een tuin in Spakenburg tot de haven op Havenpop. Dit is waar we stonden, en waar je ons straks weer ziet.
        </PageHeader>

        <section>
          <h2 className="font-poster uppercase text-brand-crm text-4xl mb-5">Binnenkort</h2>
          {komend.length + datumVolgt.length > 0 ? (
            <div className="flex flex-col gap-4">
              {komend.map((s) => <ShowRij key={s.id} show={s} />)}
              {datumVolgt.map((d) => (
                <div key={d.title} className="grid grid-cols-[84px_1fr] md:grid-cols-[120px_1fr] bg-brand-base2 border border-brand-crm/15">
                  <div className="bg-brand-gold text-brand-base3 flex items-center justify-center text-center py-6 font-poster uppercase text-xl md:text-2xl leading-none">Datum<br />volgt</div>
                  <div className="p-5 md:p-7 flex flex-col justify-center">
                    <h3 className="font-poster uppercase text-brand-crm text-3xl md:text-4xl leading-none">{d.title}</h3>
                    <p className="font-stamp text-xs text-brand-tlbr mt-2">{d.note}</p>
                  </div>
                </div>
              ))}
              <p className="text-brand-crm/75 mt-1">
                Ook een feest op de planning? <Link href="/boek-ons" className="text-brand-tlbr underline underline-offset-4">Boek ons</Link>.
              </p>
            </div>
          ) : (
            <div className="border border-dashed border-brand-crm/30 p-6 sm:p-8">
              <p className="text-brand-crm/80 leading-relaxed max-w-2xl">
                De volgende show is nog niet bekend. Op{" "}
                <a href="https://instagram.com/quarterlifecrisis.band" target="_blank" rel="noopener" className="text-brand-tlbr underline underline-offset-4">Instagram</a>{" "}
                hoor je het als eerste. Of zorg zelf voor de volgende show en{" "}
                <Link href="/boek-ons" className="text-brand-tlbr underline underline-offset-4">boek ons</Link>.
              </p>
            </div>
          )}
        </section>

        <section className="mt-16">
          <h2 className="font-poster uppercase text-brand-crm text-4xl mb-5">Al gespeeld</h2>
          <div className="flex flex-col gap-4">{gespeeld.map((s) => <ShowRij key={s.id} show={s} />)}</div>
        </section>

        <section className="mt-20">
          <h2 className="font-poster uppercase text-brand-crm text-4xl">Recht van het podium</h2>
          <p className="text-brand-crm/75 mt-1 mb-6">Tik op de speaker voor geluid.</p>
          <div className="flex flex-col gap-10">
            {gespeeld.map((s) => {
              const clips = liveMoments.filter((m) => m.showSlug === s.slug);
              if (clips.length === 0) return null;
              return (
                <div key={s.id}>
                  <h3 className="font-stamp text-brand-tlbr text-sm uppercase tracking-[0.12em] mb-3">{s.title}</h3>
                  <LiveClips clips={clips} />
                </div>
              );
            })}
          </div>
        </section>

        <BoekStrook title="Zelf een optreden boeken?" text="Een zaal, festival, bruiloft, verjaardag of bedrijfsfeest in de regio Utrecht, Amersfoort of daarbuiten? Vertel ons wat je van plan bent." button="Vraag een offerte aan" />
      </div>
    </div>
  );
}
