"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

type Trommel = { id: string; naam: string; toets: string; vorm: string };

const KIT: Trommel[] = [
  { id: "crash", naam: "Crash", toets: "A", vorm: "bg-brand-gold text-brand-base3 border-brand-goldd" },
  { id: "tom", naam: "Tom", toets: "S", vorm: "bg-brand-crm text-brand-base3 border-brand-pb" },
  { id: "kick", naam: "Kick", toets: "D", vorm: "bg-brand-pm text-brand-crm border-brand-crm" },
  { id: "snare", naam: "Snare", toets: "F", vorm: "bg-brand-crm text-brand-base3 border-brand-tl" },
  { id: "hihat", naam: "Hihat", toets: "G", vorm: "bg-brand-gold text-brand-base3 border-brand-goldd" },
];

const REACTIES: [number, string][] = [
  [90, "Aangenomen. Yoran gaat wel weer meubels maken."],
  [55, "Oké, nu begint hij te zweten."],
  [25, "Best aardig. Yoran kijkt even op."],
  [8, "Yoran hoeft zich nog geen zorgen te maken."],
  [1, "Rustig aan, de buren slapen."],
];

/** Alle geluiden worden hier gemaakt, dus er hoeft niets gedownload te worden. */
function sla(ctx: AudioContext, id: string) {
  const t = ctx.currentTime;
  const toon = (van: number, naar: number, duur: number, vol: number, type: OscillatorType = "sine") => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(van, t);
    o.frequency.exponentialRampToValueAtTime(naar, t + duur * 0.6);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + duur);
  };
  const ruis = (duur: number, vol: number, vanaf: number) => {
    const buf = ctx.createBuffer(1, ctx.sampleRate * duur, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    s.buffer = buf;
    f.type = "highpass";
    f.frequency.value = vanaf;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duur);
    s.connect(f).connect(g).connect(ctx.destination);
    s.start(t);
  };
  if (id === "kick") toon(150, 42, 0.4, 0.9);
  if (id === "tom") toon(190, 85, 0.35, 0.6);
  if (id === "snare") { ruis(0.2, 0.45, 1400); toon(220, 130, 0.12, 0.35, "triangle"); }
  if (id === "hihat") ruis(0.07, 0.3, 7500);
  if (id === "crash") ruis(1.3, 0.32, 4200);
}

export default function Drumstel() {
  const audio = useRef<AudioContext | null>(null);
  const [slagen, setSlagen] = useState(0);
  const [raak, setRaak] = useState<string | null>(null);

  const speel = useCallback((id: string) => {
    audio.current ??= new AudioContext();
    if (audio.current.state === "suspended") audio.current.resume();
    sla(audio.current, id);
    setSlagen((n) => n + 1);
    setRaak(id);
    window.setTimeout(() => setRaak((r) => (r === id ? null : r)), 90);
  }, []);

  useEffect(() => {
    const op = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = KIT.find((k) => k.toets.toLowerCase() === e.key.toLowerCase());
      if (t) speel(t.id);
    };
    window.addEventListener("keydown", op);
    return () => window.removeEventListener("keydown", op);
  }, [speel]);

  const reactie = REACTIES.find(([n]) => slagen >= n)?.[1];

  return (
    <section className="relative overflow-hidden mt-24 bg-brand-base2 border border-brand-crm/15 shadow-[12px_12px_0_0_#5d2a58] p-6 sm:p-12">
      <div className="qlc-halftone absolute inset-0 opacity-10 pointer-events-none" aria-hidden />
      <div className="relative">
        <h2 className="qlc-poster-letters font-poster uppercase text-brand-gold text-5xl sm:text-7xl leading-[0.9]">Beter dan Yoran?</h2>
        <p className="text-brand-crm/80 mt-4 max-w-xl leading-relaxed">
          Laat maar horen. Tik op de drums<span className="hidden md:inline">, of ram op A, S, D, F en G</span>.
        </p>
        <div className="grid grid-cols-6 sm:grid-cols-5 gap-3 sm:gap-6 mt-8">
          {KIT.map((k, i) => (
            <button
              key={k.id}
              type="button"
              onPointerDown={() => speel(k.id)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!e.repeat) speel(k.id); } }}
              aria-label={`Sla op de ${k.naam.toLowerCase()}`}
              className={`${i < 2 ? "col-span-3" : "col-span-2"} sm:col-span-1 mx-auto w-full max-w-[190px] aspect-square rounded-full border-[6px] flex flex-col items-center justify-center select-none touch-manipulation transition-transform duration-75 ${k.vorm} ${raak === k.id ? "scale-90" : "hover:scale-[1.03]"}`}
            >
              <span className="font-poster uppercase text-2xl lg:text-3xl leading-none">{k.naam}</span>
              <span className="hidden md:block font-stamp text-xs mt-1 opacity-75">{k.toets}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-[3.5rem] mt-7 text-lg text-brand-crm">
          {reactie}{" "}
          {slagen >= 90 && <Link href="/boek-ons" className="text-brand-tlbr underline underline-offset-4">Of boek gewoon de echte</Link>}
        </p>
      </div>
    </section>
  );
}
