import PageHeader from "../PageHeader";
import LazyVideo from "../LazyVideo";

export default function OverOns({ aantalShows }: { aantalShows: number }) {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-6xl mx-auto">

        <PageHeader label="Over ons" title="Wie we zijn" />

        {/* Two-column: photo + story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Photo */}
          <div className="relative w-full max-w-xl justify-self-center lg:justify-self-start">
            <span className="absolute -top-3 right-10 z-10 w-24 h-6 bg-brand-tlbr/40 border border-brand-crm/20 rotate-6" aria-hidden />
            <LazyVideo
              src="/videos/band.mp4"
              poster="/images/band-kuil.jpg"
              aria-label="Quarter Life Crisis arm in arm op het podium van De Kuil"
              className="w-full aspect-[4/3] object-cover border border-brand-crm/20 shadow-[12px_12px_0_0_#5d2a58] -rotate-2"
            />
          </div>

          {/* Story */}
          <div className="flex flex-col gap-5 text-base leading-relaxed text-brand-crm/80">
            <p>
              Het begon zoals de beste ideeën beginnen: met een biertje in de tuin. Zes mannen, midden twintig, en die ene vraag die maar bleef hangen, waarom zijn we eigenlijk gestopt met muziek maken?
            </p>
            <p>
              Want dat was het ding. We deden het allemaal vroeger. Gitaren, drums, keyboards. Het zat er altijd al in. Maar ergens tussen studeren, werken en "volwassen worden" waren we het kwijtgeraakt. Tot die ene koude winteravond. Eén biertje werd er vijf, en voor we het wisten hadden we een bandnaam, een groepsapp en een afspraak om te repeteren.
            </p>
            <p>
              Op onze 25e deden we wat we op onze 15e het allerliefst deden: herrie maken. En het voelde meteen weer als thuiskomen.
            </p>
            <p>
              De naam? Quarter Life Crisis. Want als je op je 25e besluit om alles opzij te zetten voor muziek, dan is dat óf een crisis, óf het beste besluit dat je ooit hebt genomen. Wij denken het tweede.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="border border-brand-crm/15  p-4 bg-brand-bg-2 text-center shadow-[6px_6px_0_0_#5d2a58]">
                <div className="font-poster text-4xl sm:text-5xl text-brand-gold leading-none">{aantalShows}</div>
                <div className="text-xs font-stamp text-brand-text-muted uppercase tracking-widest mt-2">Shows</div>
              </div>
              <div className="border border-brand-crm/15  p-4 bg-brand-bg-2 text-center shadow-[6px_6px_0_0_#5d2a58]">
                <div className="font-poster text-4xl sm:text-5xl text-brand-gold leading-none">6</div>
                <div className="text-xs font-stamp text-brand-text-muted uppercase tracking-widest mt-2">Leden</div>
              </div>
              <div className="border border-brand-crm/15  p-4 bg-brand-bg-2 text-center shadow-[6px_6px_0_0_#5d2a58]">
                <div className="font-poster text-4xl sm:text-5xl text-brand-gold leading-none">1</div>
                <div className="text-xs font-stamp text-brand-text-muted uppercase tracking-widest mt-2">Missie</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
