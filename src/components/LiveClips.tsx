"use client";

import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import LazyVideo from "./LazyVideo";
import type { LiveMoment } from "@/data";

/** Clips naast elkaar op gelijke hoogte: staand blijft staand, liggend blijft liggend. */
export default function LiveClips({ clips }: { clips: LiveMoment[] }) {
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  return (
    <div className="flex gap-4 overflow-x-auto snap-x snap-proximity pb-4">
      {clips.map((m) => {
        const aan = unmutedId === m.id;
        return (
          <figure key={m.id} className={`relative snap-start shrink-0 h-[400px] sm:h-[440px] max-w-[85vw] overflow-hidden border border-brand-crm/20 bg-brand-base3 ${m.portrait ? "aspect-[9/16]" : "aspect-video"}`}>
            <LazyVideo src={m.video} poster={m.poster} muted={!aan} aria-label={`Quarter Life Crisis live: ${m.title}`} className="w-full h-full object-cover" />
            <figcaption className="absolute left-3 bottom-3 font-stamp text-xs tracking-wide uppercase text-brand-crm bg-brand-base3/85 px-2 py-1">{m.title}</figcaption>
            <button
              type="button"
              onClick={() => setUnmutedId(aan ? null : m.id)}
              aria-label={aan ? "Geluid uit" : "Geluid aan"}
              aria-pressed={aan}
              className={`absolute right-3 bottom-3 w-10 h-10 flex items-center justify-center border transition-colors ${aan ? "bg-brand-gold text-brand-base3 border-brand-gold" : "bg-brand-base3/85 text-brand-crm border-brand-crm/30 hover:border-brand-gold hover:text-brand-gold"}`}
            >
              {aan ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </figure>
        );
      })}
    </div>
  );
}
