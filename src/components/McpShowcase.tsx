'use client';

import { useState } from 'react';
import { Check, Copy, Sparkles, Terminal } from 'lucide-react';
import { PhoneFrame } from './PhoneFrame';

const MCP_TOOLS = [
  {
    name: 'start_workout',
    prompt: '“Start today’s workout and show me all exercises.”',
    detail: 'Opens today’s scheduled split in 2 DB reads and returns the full numbered exercise list with current target weights.',
  },
  {
    name: 'log_workout_sets',
    prompt: '“Log 3 sets of t-bar row at 30kg each.”',
    detail: 'Fuzzy-matches exercise names, preserves planned reps when omitted, and saves straight to your active session.',
  },
  {
    name: 'get_personal_bests',
    prompt: '“Check my personal bests for today’s exercise.”',
    detail: 'Returns heaviest weight × reps, completed sets, and achieved date for every movement in today’s split.',
  },
  {
    name: 'get_today_workout',
    prompt: '“What does my split for tomorrow look like?”',
    detail: 'Supports dayOffset (-7 to +7) in just 2 reads, respecting rest days and today↔tomorrow swaps.',
  },
  {
    name: 'finish_workout',
    prompt: '“Finish workout.”',
    detail: 'Saves to Repday History, updates Weekly/All-Time totals, and bumps next week’s progressive-overload targets.',
  },
  {
    name: 'delete_workout',
    prompt: '“Delete that test session from my history.”',
    detail: 'Cleanly removes a logged session and restores your all-time, weekly, and monthly volume totals.',
  },
] as const;

export function McpShowcase() {
  const [selectedTool, setSelectedTool] = useState<number>(2);
  const [copied, setCopied] = useState(false);

  const active = MCP_TOOLS[selectedTool];

  const copyEndpoint = async () => {
    try {
      await navigator.clipboard.writeText('https://repday.expo.app/api/mcp');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard unavailable in non-secure preview */
    }
  };

  return (
    <section
      data-stack-section
      className="z-[7] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-center py-16 pb-20 sm:py-24 px-5 sm:px-10 bg-midnight-card text-[#F8FAFC] rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-28px_72px_rgba(11,15,24,0.32)]"
    >
      <div data-stack-inner className="w-full max-w-6xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-[#E8BD57]/15 text-gold border border-[#E8BD57]/35">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Built-in AI Coach + Hosted Remote MCP</span>
          </div>
          <h2 className="text-[28px] sm:text-[40px] font-extrabold tracking-[-0.035em] leading-[1.06]">
            Ask your AI Coach inside Repday—or talk directly to Claude.
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#9BA6BA]">
            Your active split, training goal, volume, and PRs are always in context. Chat inside
            Repday’s Coaching Desk, or connect Repday’s hosted MCP endpoint to Claude and log sets,
            inspect PRs, or check tomorrow’s workout straight from conversation.
          </p>
        </div>

        <button
          type="button"
          onClick={copyEndpoint}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl font-mono text-xs font-bold shrink-0 bg-[#1A2233] border border-[#2A364F] text-gold hover:border-gold/60 transition cursor-pointer"
          aria-label="Copy Repday MCP endpoint URL"
        >
          <Terminal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>repday.expo.app/api/mcp</span>
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Real Side-by-Side Phones: In-App AI Coach + Real Claude iOS MCP Chat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col items-center gap-3.5" data-phone-lift>
          <PhoneFrame
            src="/assets/screen-ai-coach.jpg"
            alt="Repday AI Coach screen with Pull A training context"
            dark
          />
          <div className="text-center max-w-xs">
            <div className="text-sm font-extrabold text-white">In-App AI Coaching Desk</div>
            <p className="text-xs mt-1 text-[#9BA6BA] leading-relaxed">
              Pre-loaded with your current split, goal, and history—start with one tap.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3.5" data-phone-lift>
          <PhoneFrame
            src="/assets/screen-mcp-claude.png"
            alt="Real Claude iOS app connected to Repday Hosted MCP listing Pull A personal bests"
            dark
          />
          <div className="text-center max-w-xs">
            <div className="text-sm font-extrabold text-gold">Real Claude MCP Integration</div>
            <p className="text-xs mt-1 text-[#9BA6BA] leading-relaxed">
              17 live tools with revocable personal tokens—works in Claude, Cursor, and any MCP client.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive MCP Tool Explorer */}
      <div className="rounded-3xl p-5 bg-[#171E2E] border border-[#263149] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#9BA6BA]">
            Explore Repday’s Hosted MCP Tools (17 total)
          </span>
          <span className="text-xs font-semibold text-emerald-400">
            SHA-256 personal tokens · Redis cached
          </span>
        </div>

        <div role="tablist" aria-label="MCP tool examples" className="flex flex-wrap gap-2">
          {MCP_TOOLS.map((tool, index) => {
            const isSelected = index === selectedTool;
            return (
              <button
                key={tool.name}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedTool(index)}
                className={`px-3 py-1.5 rounded-full font-mono text-xs font-bold transition cursor-pointer ${
                  isSelected
                    ? 'bg-gold text-gold-ink'
                    : 'bg-[#101522] text-[#CBD5E1] border border-[#28334A] hover:border-[#3B4A6B]'
                }`}
              >
                {tool.name}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl p-4 bg-[#0E131F] border border-[#222C42] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-sm font-bold text-white">{active.prompt}</div>
            <p className="text-xs text-[#9BA6BA] leading-relaxed">{active.detail}</p>
          </div>
          <span className="font-mono text-xs font-bold text-gold shrink-0">
            {active.name}()
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}
