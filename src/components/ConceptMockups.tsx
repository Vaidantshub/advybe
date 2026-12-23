import React from 'react';
import { Play } from 'lucide-react';
import type { ConceptProject } from '../data/advybeData';

interface ConceptMockupProps {
  project: ConceptProject;
}

export const ConceptMockup: React.FC<ConceptMockupProps> = ({ project }) => {
  switch (project.mockupType) {
    case 'editorial-web':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#151619] p-6 sm:p-10 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          {/* Browser Frame Placeholder */}
          <div className="mx-auto w-full max-w-[540px] border border-white/12 bg-[#1D1E22] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-[#FF6338]" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
                Flagship Concept UI
              </span>
            </div>
            <div className="grid grid-cols-12 gap-4 p-5 sm:p-7">
              <div className="col-span-7 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#FF6338]">
                    Botanical Formulation
                  </span>
                  <p className="mt-2 font-display text-xl sm:text-2xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F4F0]">
                    Clinical Clarity. Tactile Ritual.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <span className="inline-block bg-[#F5F4F0] px-3 py-1.5 text-[10px] font-medium text-[#090A0B]">
                    Explore Routine
                  </span>
                  <span className="text-[10px] text-[#9A9B9F]">Concept Layout</span>
                </div>
              </div>
              <div className="col-span-5 aspect-[3/4] bg-[#25262B] relative flex items-end p-3 border border-white/10">
                <div className="mx-auto mb-2 h-24 w-12 bg-[#090A0B] relative border border-white/10">
                  <div className="absolute -top-3 left-1/2 h-3 w-5 -translate-x-1/2 bg-[#9A9B9F]" />
                  <div className="absolute inset-x-2 top-5 h-8 bg-[#F5F4F0]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'vertical-ugc':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#171817] p-6 sm:p-8 flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          {/* Vertical 9:16 Phone Ad Frame */}
          <div className="relative w-full max-w-[230px] aspect-[9/16] rounded-[26px] border border-[#F5F4F0]/20 bg-[#222421] p-4 flex flex-col justify-between shadow-[0_24px_56px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between text-[10px] text-[#F5F4F0]/70">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6338]" />
                9:16 AD SPEC
              </span>
              <span>00:15</span>
            </div>

            <div className="my-auto flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F5F4F0]/30 bg-[#171817]/70 text-[#F5F4F0]">
                <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-[#F5F4F0]">
                Hook Frame 01: Built For Pace.
              </p>
              <span className="mt-2 border border-[#F5F4F0]/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#F5F4F0]/70">
                UGC Storyboard Mockup
              </span>
            </div>

            <div className="space-y-2 border-t border-[#F5F4F0]/12 pt-3">
              <div className="h-1 w-full bg-[#F5F4F0]/15 overflow-hidden">
                <div className="h-full w-2/3 bg-[#FF6338]" />
              </div>
              <div className="flex justify-between text-[9px] uppercase tracking-[0.1em] text-[#F5F4F0]/55">
                <span>Pattern Interrupt</span>
                <span>CTA Frame</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'hardware-launch':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#1F201E] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#F5F4F0]/60">
            <span>Industrial Key Visual</span>
            <span className="text-[#FF6338]">Series 01 Concept</span>
          </div>

          {/* Sculpted acoustic dial visual plate */}
          <div className="my-auto flex items-center justify-center py-4">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#F5F4F0]/15 bg-[#171817] shadow-[inset_0_2px_18px_rgba(255,255,255,0.06),0_20px_40px_rgba(0,0,0,0.4)]">
              <div className="h-28 w-28 rounded-full border border-[#F5F4F0]/25 bg-gradient-to-b from-[#2B2D2A] to-[#141514] flex items-center justify-center">
                <div className="h-12 w-12 rounded-full border border-[#FF6338]/75 bg-[#171817]" />
              </div>
              <span className="absolute top-3 h-2 w-0.5 bg-[#FF6338]" />
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-[#F5F4F0]/12 pt-3">
            <span className="font-display text-sm font-medium text-[#F5F4F0]">
              Precision Acoustic Campaign
            </span>
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#F5F4F0]/55">
              4:3 Plate
            </span>
          </div>
        </div>
      );

    case 'architecture-grid':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#151619] p-6 sm:p-10 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <div className="flex items-center justify-between border-b border-white/12 pb-3 text-[10px] uppercase tracking-[0.14em] text-[#9A9B9F]">
            <span>Swiss Editorial Grid</span>
            <span>Web Architecture Concept</span>
          </div>

          <div className="my-auto grid grid-cols-12 gap-3 py-4">
            <div className="col-span-5 border border-white/12 bg-[#1D1E22] p-4 flex flex-col justify-between">
              <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#F5F4F0]">
                04
              </span>
              <div className="mt-8 space-y-1.5">
                <div className="h-2 w-4/5 bg-[#F5F4F0]" />
                <div className="h-2 w-3/5 bg-white/25" />
                <div className="h-2 w-2/3 bg-white/15" />
              </div>
            </div>
            <div className="col-span-7 border border-white/12 bg-[#090A0B] p-4 flex flex-col justify-between text-[#F5F4F0]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.12em] text-[#9A9B9F]">
                  Spatial Monograph
                </span>
                <span className="h-2 w-2 rounded-full bg-[#FF6338]" />
              </div>
              <div className="mt-8 grid grid-cols-3 gap-2">
                <div className="aspect-square border border-white/20" />
                <div className="aspect-square bg-white/10" />
                <div className="aspect-square border border-[#FF6338]/60" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#9A9B9F]">
            <span>Typography-led Portfolio System</span>
            <span className="font-display font-medium text-[#F5F4F0]">16:10</span>
          </div>
        </div>
      );
  }
};
