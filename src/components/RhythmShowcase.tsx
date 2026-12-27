'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PhoneFrame } from './PhoneFrame';

export function RhythmShowcase() {
  const [view, setView] = useState<'progress' | 'splits'>('progress');

  return (
    <section
      data-stack-section
      className="z-[4] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-center py-16 pb-20 sm:py-24 px-5 sm:px-10 bg-sky-card border-t border-[#D6E7FE] rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(17,22,34,0.11)]"
    >
      <div
        data-stack-inner
        className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
      <div className="lg:col-span-6 space-y-5">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/mascot-face.jpg"
            alt="Repday smiling mascot"
            width={72}
            height={72}
            className="w-16 h-16 object-contain blend-mascot shrink-0"
          />
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white text-cobalt">
            Real rhythm, zero burnout
          </span>
        </div>

        <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-0.035em] leading-[1.08] text-ink">
          Rest days and volume totals that tell the real story.
        </h2>

        <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
          Missed Monday? Repday marks missed days as automatic rest without breaking your routine.
          Toggle any single date as a rest day or swap today and tomorrow in one tap—your recurring
          weekly split stays untouched while This Week, This Month, and All-Time totals stay
          up to date.
        </p>

        <div role="tablist" aria-label="Choose rhythm screen" className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'progress'}
            onClick={() => setView('progress')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
              view === 'progress'
                ? 'bg-ink text-white'
                : 'bg-white text-ink hover:bg-white/80'
            }`}
          >
            Progress Tracking
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'splits'}
            onClick={() => setView('splits')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
              view === 'splits'
                ? 'bg-ink text-white'
                : 'bg-white text-ink hover:bg-white/80'
            }`}
          >
            Workout Splits
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
          <div className="rounded-2xl p-4 bg-white/85 border border-white">
            <div className="font-extrabold text-ink">Smart rest overrides</div>
            <p className="text-[#64748B] mt-1 leading-relaxed">
              Auto-rest detection, one-date rest toggle, and instant today↔tomorrow swap.
            </p>
          </div>
          <div className="rounded-2xl p-4 bg-white/85 border border-white">
            <div className="font-extrabold text-ink">Real Personal Bests</div>
            <p className="text-[#64748B] mt-1 leading-relaxed">
              Heaviest weight × reps, total completed sets in that session, and exact date.
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 flex justify-center" data-phone-lift>
        <PhoneFrame
          src={view === 'progress' ? '/assets/screen-progress.jpg' : '/assets/screen-splits.jpg'}
          alt={
            view === 'progress'
              ? 'Repday Progress Tracking with Weekly Activity and 6,952 kg lifted this week'
              : 'Repday Home Weekly Activity and Workout Splits carousel'
          }
        />
      </div>
      </div>
    </section>
  );
}
