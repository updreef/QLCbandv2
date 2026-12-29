"use client";

import { useState } from "react";
import { members } from "../../data";
import { Star, Sliders, Zap, X, Instagram, Music } from "lucide-react";
import PageHeader from "../PageHeader";
import LazyVideo from "../LazyVideo";
import Drumstel from "../Drumstel";

export default function Mannen() {
  const [selectedMember, setSelectedMember] = useState<typeof members[0] | null>(null);

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        <PageHeader label="De mannen" title="De muzikanten">
          Van jongs af aan bezig met muziek, en op ons 25e besloten om er nooit meer mee te stoppen. Tik op een muzikant voor het hele verhaal.
        </PageHeader>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member, idx) => {
            const isEven = idx % 2 === 0;
            if (member.open) {
              return (
                <div
                  key={member.name}
                  className={`bg-brand-bg-2 border-3 border-dashed border-brand-tlbr/60  overflow-hidden ${
                    isEven ? " shadow-[8px_8px_0_0_#1c857a]" : " shadow-[8px_8px_0_0_#1c857a]"
                  }`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden border-b-2 border-dashed border-brand-tlbr/50 bg-brand-bg-3 flex flex-col items-center justify-center text-center p-6">
                    <div className="bg-brand-tlbr/15 border-2 border-brand-tlbr rounded-full p-5 mb-4">
                      <Music className="w-8 h-8 text-brand-tlbr" />
                    </div>
                    <h3 className="font-poster text-2xl text-brand-cream uppercase tracking-wide">{member.name}</h3>
                    <p className="text-xs font-stamp text-brand-tlbr uppercase tracking-wider mt-1">{member.role}</p>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-brand-text-muted">{member.bio}</p>
                    <a
                      href="/boek-ons"
                      className="inline-block text-xs font-stamp text-brand-gold mt-3 uppercase tracking-wider font-semibold hover:text-brand-tlbr transition-colors"
                    >
                      Reageer, neem contact op →
                    </a>
                  </div>
                </div>
              );
            }
            return (
              <div
                key={member.name}
                onClick={() => setSelectedMember(member)}
                className={`group bg-brand-bg-2 border border-brand-crm/15  overflow-hidden cursor-pointer hover:border-brand-gold transition-colors ${
                  isEven ? " shadow-[8px_8px_0_0_#5d2a58]" : " shadow-[8px_8px_0_0_#5d2a58]"
                }`}
              >
                {/* Member Video */}
                <div className="relative aspect-[4/5] overflow-hidden border-b border-brand-crm/15 bg-brand-bg-3">
                  <LazyVideo
                    src={member.video}
                    poster={member.avatar}
                    aria-label={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-bg-3/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
                    <div>
                      <h3 className="font-poster text-2xl text-brand-cream uppercase tracking-wide">
                        {member.name}
                      </h3>
                      <p className="text-xs font-stamp text-brand-tlbr uppercase tracking-wider">
                        {member.role}
                      </p>
                    </div>
                    <div className="bg-brand-red border border-brand-crm p-1.5 rounded-full shadow-md group-hover:rotate-12 transition-transform">
                      <Zap className="w-4 h-4 text-white fill-current" />
                    </div>
                  </div>
                </div>

                {/* Member Brief Card Info */}
                <div className="p-5">
                  <p className="text-sm text-brand-text-muted line-clamp-2">
                    {member.bio}
                  </p>
                  <p className="text-xs font-stamp text-brand-gold mt-3 uppercase tracking-wider font-semibold">
                    Lees de hele bio →
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <Drumstel />

        {/* Member Focus Lightbox Modal */}
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
            <div className="relative bg-brand-bg-2 border border-brand-crm/15  max-w-2xl w-full overflow-hidden shadow-[8px_8px_0_0_#5d2a58] animate-in zoom-in-95 duration-200">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-brand-bg-3 border border-brand-crm/15 text-brand-cream hover:text-brand-tlbr hover:rotate-90 transition-all rounded-full"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left side video */}
                <div className="md:col-span-5 h-48 md:h-full relative border-b-2 md:border-b-0 md:border-r border-brand-crm/15 bg-brand-bg-3">
                  <LazyVideo
                    src={selectedMember.video}
                    poster={selectedMember.avatar}
                    aria-label={selectedMember.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right side details */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-4">
                  <div>
                    <h3 className="font-poster text-3xl text-brand-cream uppercase tracking-wide leading-none">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs font-stamp text-brand-tlbr uppercase tracking-wider mt-1.5">
                      {selectedMember.role}
                    </p>
                  </div>

                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {selectedMember.bio}
                  </p>

                  {/* Fun Fact (optioneel) */}
                  {selectedMember.funFact && (
                    <div className="bg-brand-bg-3 border border-brand-crm/10 p-3  text-xs">
                    <p className="font-stamp text-brand-gold font-semibold flex items-center gap-1 uppercase tracking-wider">
                      <Star className="w-3.5 h-3.5 fill-brand-amber" /> Fun Fact:
                    </p>
                    <p className="text-brand-text mt-1">{selectedMember.funFact}</p>
                  </div>
                  )}

                  {/* Gear List (optional) */}
                  {selectedMember.gear.length > 0 && (
                    <div>
                      <p className="font-stamp text-xs text-brand-tlbr font-semibold flex items-center gap-1 uppercase tracking-wider mb-1.5">
                        <Sliders className="w-3.5 h-3.5" /> Gear & Uitrusting:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedMember.gear.map((g) => (
                          <span key={g} className="text-xs font-semibold bg-brand-bg-3 border border-brand-crm/10 px-2.5 py-1 text-brand-cream rounded">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Instagram */}
                  {selectedMember.instagram && (
                    <a
                      href={selectedMember.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-stamp text-brand-tlbr hover:text-brand-gold transition-colors uppercase tracking-wider mt-1"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      {selectedMember.instagram.replace('https://instagram.com/', '@')}
                    </a>
                  )}

                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
