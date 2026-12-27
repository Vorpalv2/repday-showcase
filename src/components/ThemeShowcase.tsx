'use client';

import { useState } from 'react';
import { BellRing } from 'lucide-react';
import { PhoneFrame } from './PhoneFrame';

const THEMES = [
  {
    id: 'light',
    label: 'Light',
    badge: 'Free',
    bg: '#FFFFFF',
    surface: '#F5F6F9',
    ink: '#17191D',
    accent: '#3478F6',
    accentText: '#FFFFFF',
    border: '#E5E7EB',
    note: 'Clean and bright daylight clarity.',
  },
  {
    id: 'dark',
    label: 'Dark',
    badge: 'Free',
    bg: '#000000',
    surface: '#151C25',
    ink: '#F3F5F8',
    accent: '#78AAFF',
    accentText: '#0A101B',
    border: '#28313D',
    note: 'Pure OLED black for low-light gyms.',
  },
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    badge: 'Plus',
    bg: '#F5DC42',
    surface: '#FFF1A1',
    ink: '#0754BD',
    accent: '#005BDB',
    accentText: '#FFE957',
    border: '#D2B927',
    note: 'Electric yellow and cobalt high contrast.',
  },
  {
    id: 'platinum',
    label: 'Platinum',
    badge: 'Plus',
    bg: '#EEF0F6',
    surface: '#FAFBFF',
    ink: '#202940',
    accent: '#4757A5',
    accentText: '#FFFFFF',
    border: '#CED4E2',
    note: 'Porcelain, silver, and deep indigo.',
  },
] as const;

export function ThemeShowcase() {
  const [selectedId, setSelectedId] = useState<(typeof THEMES)[number]['id']>('light');
  const active = THEMES.find((t) => t.id === selectedId) ?? THEMES[0];

  return (
    <section
      data-stack-section
      className="z-[8] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-center py-16 pb-20 sm:py-24 px-5 sm:px-10 bg-lavender-card border-t border-[#E1DFFE] rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(11,15,24,0.22)]"
    >
      <div
        data-stack-inner
        className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
      <div className="lg:col-span-6 space-y-5">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#4F46E5]">
          Make it yours
        </span>

        <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-[-0.035em] leading-[1.08] text-ink">
          Four crafted themes, Live Sync, and lock-screen rest alerts.
        </h2>

        <p className="text-sm sm:text-base leading-relaxed text-[#4B4870]">
          Pick the palette that feels right in your gym, sync changes across desktop and phone in
          real time, and arm Web Push rest notifications (with an instant 1-tap Test button) so you
          get buzzed when your rest countdown ends—even with your phone locked.
        </p>

        {/* Interactive Theme Selector */}
        <div role="tablist" aria-label="Preview Repday theme" className="flex flex-wrap gap-2">
          {THEMES.map((theme) => {
            const isSelected = theme.id === selectedId;
            return (
              <button
                key={theme.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(theme.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  isSelected
                    ? 'bg-ink text-white shadow-sm'
                    : 'bg-white text-ink border border-[#DDDDF5] hover:border-ink/40'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/15"
                  style={{ backgroundColor: theme.bg }}
                  aria-hidden="true"
                />
                <span>{theme.label}</span>
                {theme.badge === 'Plus' && (
                  <span className={isSelected ? 'text-gold' : 'text-[#8A6208]'}>✦</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Theme Mini Preview Card */}
        <div
          className="rounded-3xl p-5 transition-all duration-300"
          style={{
            backgroundColor: active.bg,
            color: active.ink,
            border: `2px solid ${active.border}`,
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-70">
                {active.label} Theme · {active.badge}
              </div>
              <div className="text-lg font-extrabold mt-0.5">Pull A · Heavy Row</div>
              <div className="text-xs opacity-75 mt-0.5">{active.note}</div>
            </div>
            <span
              className="px-3.5 py-2 rounded-full text-xs font-extrabold shrink-0"
              style={{ backgroundColor: active.accent, color: active.accentText }}
            >
              Start ▶
            </span>
          </div>
          <div
            className="mt-4 rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs tabular"
            style={{ backgroundColor: active.surface }}
          >
            <span className="font-semibold flex items-center gap-1.5">
              <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
              Rest alert armed
            </span>
            <span className="font-extrabold" style={{ color: active.accent }}>
              01:30 · Web Push
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 flex justify-center" data-phone-lift>
        <PhoneFrame
          src="/assets/screen-profile.jpg"
          alt="Repday Profile screen showing Light, Dark, Cyberpunk, and Platinum themes plus Rest notifications"
        />
      </div>
      </div>
    </section>
  );
}
