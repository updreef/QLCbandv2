"use client";

import { useEffect, useRef } from "react";

/** Openingsvideo van de homepage. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  // Eén videobestand per schermmaat, zodat een telefoon niet ook de brede versie ophaalt.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const vorm = window.matchMedia("(max-width: 639px)").matches ? "staand" : "breed";
    v.poster = `/images/avond-${vorm}.jpg`;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.src = `/videos/hero/avond-${vorm}.mp4`;
    v.muted = true;

    // Uit beeld gescrold? Dan pauzeert de video.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Breed scherm: staande telefoonvideo op eigen formaat rechts, zo blijft hij scherp. Telefoon: beeldvullend. */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-[62%] sm:[mask-image:linear-gradient(to_right,transparent,black_50%)]">
        <video ref={ref} className="w-full h-full object-cover" poster="/images/avond-breed.jpg" muted loop playsInline preload="none" aria-hidden="true" />
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-brand-base3 via-brand-base3/50 to-brand-base3/20 sm:from-brand-base3/60 sm:via-transparent sm:to-transparent" />
    </>
  );
}
