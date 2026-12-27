'use client';

import { useState } from 'react';
import { PhoneFrame } from './PhoneFrame';

type HeroId = 'splits' | 'ongoing' | 'complete';

const HERO_SCREENS: Array<{
  id: HeroId;
  pill: string;
  caption: string;
  src: string;
  alt: string;
}> = [
  {
    id: 'splits',
    pill: '1. Weekly Splits',
    caption: 'Weekly Activity & Splits',
    src: '/assets/screen-splits.jpg',
    alt: 'Repday Home Weekly Activity and Workout Splits screen',
  },
  {
    id: 'ongoing',
    pill: '2. Active Cards View',
    caption: 'Active Workout · Cards View',
    src: '/assets/screen-ongoing.jpg',
    alt: 'Repday Active Workout Cards View with Complete set and Complete all',
  },
  {
    id: 'complete',
    pill: '3. Workout Summary',
    caption: 'Finish & Apple Health Sync',
    src: '/assets/screen-complete.jpg',
    alt: 'Repday Workout Complete confetti summary with Apple Health logging',
  },
];

export function HeroPhoneFan() {
  const [focusId, setFocusId] = useState<HeroId>('ongoing');

  return (
    <section
      data-stack-section
      className="z-[3] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-center px-5 sm:px-10 py-16 pb-20 sm:py-20 overflow-hidden border-t border-[#D6E7FE] rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(17,22,34,0.10)]"
      style={{ background: 'linear-gradient(180deg, #EBF4FF 0%, #F7FAFF 100%)' }}
    >
      <div data-stack-inner className="w-full max-w-6xl mx-auto">
      <div
        role="tablist"
        aria-label="Highlight app screen"
        className="flex flex-wrap items-center justify-center gap-2 mb-8"
      >
        {HERO_SCREENS.map((item) => {
          const active = item.id === focusId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFocusId(item.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-ink text-white shadow-sm'
                  : 'bg-white text-[#475569] hover:text-ink border border-[#DCE6F5]'
              }`}
            >
              {item.pill}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
        {HERO_SCREENS.map((item) => {
          const active = item.id === focusId;
          return (
            <div
              key={item.id}
              onClick={() => setFocusId(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFocusId(item.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={active}
              aria-label={`Focus ${item.caption}`}
              className={`cursor-pointer flex flex-col items-center transition-all duration-300 ${
                active ? 'md:scale-105 z-10 opacity-100' : 'md:scale-[0.94] md:opacity-85 hover:opacity-100'
              }`}
            >
              <PhoneFrame
                src={item.src}
                alt={item.alt}
                priority={item.id === 'ongoing'}
                className={active ? 'w-[260px] sm:w-[274px]' : 'w-[244px] sm:w-[258px]'}
                sizes="(max-width: 768px) 260px, 275px"
              />
              <span
                className={`mt-3.5 text-xs transition-colors ${
                  active ? 'font-extrabold text-cobalt-dark' : 'font-semibold text-[#475569]'
                }`}
              >
                {item.caption}
              </span>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
