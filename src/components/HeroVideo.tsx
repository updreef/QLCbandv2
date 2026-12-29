"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

/** Openingsvideo van de homepage, met een knop om het geluid van de zaal aan te zetten. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [geluid, setGeluid] = useState(false);

  // Eén videobestand per schermmaat, zodat een telefoon niet ook de brede versie ophaalt.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const vorm = window.matchMedia("(max-width: 639px)").matches ? "staand" : "breed";
    v.poster = `/images/avond-${vorm}.jpg`;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.src = `/videos/hero/avond-${vorm}.mp4`;
    v.muted = true;
    v.play().catch(() => {});

    // Uit beeld gescrold? Dan stopt de video, en dus ook het geluid.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const wissel = () => {
    const v = ref.current;
    if (!v) return;
    if (!v.src) v.src = `/videos/hero/avond-${window.innerWidth < 640 ? "staand" : "breed"}.mp4`;
    v.muted = geluid;
    if (!geluid) v.currentTime = 0;
    v.play().catch(() => {});
    setGeluid(!geluid);
  };

  return (
    <>
      {/* Breed scherm: staande telefoonvideo op eigen formaat rechts, zo blijft hij scherp. Telefoon: beeldvullend. */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-[62%] sm:[mask-image:linear-gradient(to_right,transparent,black_50%)]">
        <video ref={ref} className="w-full h-full object-cover" poster="/images/avond-breed.jpg" muted loop playsInline preload="none" aria-hidden="true" />
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-brand-base3 via-brand-base3/50 to-brand-base3/20 sm:from-brand-base3/60 sm:via-transparent sm:to-transparent" />
      <button
        type="button"
        onClick={wissel}
        className={`absolute z-20 right-4 top-24 sm:top-auto sm:bottom-20 sm:right-8 flex items-center gap-3 px-4 py-3 font-poster uppercase tracking-wider text-lg border-2 transition-colors ${
          geluid ? "bg-brand-gold text-brand-base3 border-brand-gold" : "bg-brand-base3/70 text-brand-crm border-brand-crm/50 hover:border-brand-gold hover:text-brand-gold"
        }`}
      >
        {geluid ? (
          <span className="flex items-end gap-[3px] h-5" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="w-[4px] h-full origin-bottom bg-current qlc-eq" style={{ animationDelay: `${i * -0.23}s` }} />
            ))}
          </span>
        ) : (
          <Volume2 className="w-5 h-5" aria-hidden="true" />
        )}
        {geluid ? "Geluid uit" : "Geluid aan"}
      </button>
    </>
  );
}
