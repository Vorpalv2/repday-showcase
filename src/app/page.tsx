import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check, Dumbbell, Sparkles } from 'lucide-react';
import { HeroPhoneFan } from '@/components/HeroPhoneFan';
import { McpShowcase } from '@/components/McpShowcase';
import { PhoneFrame } from '@/components/PhoneFrame';
import { PromoVideoShowcase } from '@/components/PromoVideoShowcase';
import { RhythmShowcase } from '@/components/RhythmShowcase';
import { SmoothScrollMotion } from '@/components/SmoothScrollMotion';
import { ThemeShowcase } from '@/components/ThemeShowcase';

const APP_URL = 'https://repday.expo.app';

export default function HomePage() {
  return (
    <>
      <SmoothScrollMotion />

      {/* Sticky Floating Pill Navbar */}
      <header className="sticky top-4 z-40 px-4">
        <nav
          aria-label="Primary navigation"
          className="max-w-5xl mx-auto px-4 sm:px-5 py-2.5 rounded-full flex items-center justify-between bg-white/90 backdrop-blur-md border border-[#EAECEF] shadow-[0_8px_28px_rgba(20,23,31,0.06)]"
        >
          <a href="#top" className="flex items-center gap-2.5 rounded-full">
            <Image
              src="/assets/mascot-face.jpg"
              alt="Repday mascot"
              width={36}
              height={36}
              priority
              className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] bg-white"
            />
            <span className="text-[17px] font-extrabold tracking-[-0.03em] text-ink">Repday</span>
          </a>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-muted">
            <a href="#promo" className="hover:text-ink transition">
              Demo
            </a>
            <a href="#rhythm" className="hover:text-ink transition">
              Progress
            </a>
            <a href="#workout" className="hover:text-ink transition">
              Between Sets
            </a>
            <a href="#library" className="hover:text-ink transition">
              1,324 Exercises
            </a>
            <a href="#ai-mcp" className="hover:text-ink transition">
              AI &amp; Claude MCP
            </a>
            <a href="#themes" className="hover:text-ink transition">
              Themes
            </a>
            <a href="#pricing" className="hover:text-ink transition">
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full text-xs font-bold bg-butter-card text-[#5A430D] border border-[#F0D48B] hover:brightness-95 transition"
            >
              ₹29/mo Plus
            </a>
            <a
              href={APP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold bg-ink text-white hover:opacity-90 transition"
            >
              <span>Open Repday</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="w-full pt-8 relative">
        {/* HERO */}
        <section
          data-stack-section
          className="z-[1] w-full pt-12 sm:pt-16 pb-20 sm:pb-28 bg-white"
        >
          <div data-stack-inner>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold mb-5 bg-sky-card text-cobalt-dark"
            >
              <Dumbbell className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Workout tracker for real gym floors · Web, iOS PWA &amp; Hosted Claude MCP</span>
            </div>

            <h1
              data-hero-stagger
              className="max-w-3xl text-[36px] sm:text-[54px] lg:text-[62px] font-extrabold tracking-[-0.04em] leading-[1.03] text-ink"
            >
              Strength tracking that
              <br />
              actually shows up with you.
            </h1>

            <p
              data-hero-stagger
              className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-muted"
            >
              Log sets in two taps, browse 1,324 illustrated movements, take guilt-free rest days, or
              check your PRs and log workouts straight from Claude.
            </p>

            <div data-hero-stagger className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-cobalt text-white shadow-[0_12px_28px_rgba(37,99,235,0.32)] hover:bg-cobalt-dark transition"
              >
                <span>Start Training Free</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#ai-mcp"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-bold bg-white text-ink border border-[#DDE2EA] hover:border-ink/40 transition"
              >
                <Sparkles className="w-4 h-4 text-[#B88416]" aria-hidden="true" />
                <span>See Claude MCP in Action</span>
              </a>
            </div>
          </div>
          </div>
        </section>

        {/* SECTION 1: PURE PROMO VIDEO TOUR (RIGHT BELOW HERO) */}
        <div id="promo" className="h-0 w-full pointer-events-none" aria-hidden="true" />
        <PromoVideoShowcase />

        {/* SECTION 2: FULL-WIDTH 3-PHONE HERO FAN */}
        <HeroPhoneFan />

        {/* SECTION 3: WEEKLY RHYTHM & PROGRESS */}
        <div id="rhythm" className="h-0 w-full pointer-events-none" aria-hidden="true" />
        <RhythmShowcase />

        {/* SECTION 4: BETWEEN SETS -> CELEBRATION */}
        <div id="workout" className="h-0 w-full pointer-events-none" aria-hidden="true" />
        <section
          data-stack-section
          className="z-[5] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-center py-16 pb-20 sm:py-24 px-5 sm:px-10 bg-butter-card border-t border-[#F6E2AD] rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(17,22,34,0.12)]"
        >
          <div data-stack-inner className="w-full max-w-6xl mx-auto space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#8A6208]">
                Designed for the gym floor
              </span>
              <h2 className="text-[28px] sm:text-[42px] font-extrabold tracking-[-0.035em] leading-[1.06] text-ink">
                Two taps per set. One tap to finish the whole exercise.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5B4C2A]">
                Adjust loads fast with tactile <strong>±2.5 kg</strong> and <strong>±1 rep</strong>{' '}
                steppers in Cards view or fly through List view. Tap <strong>Complete all</strong>{' '}
                when you hit every planned set, add or remove an exercise for today only without
                messing up your saved split, and celebrate every finish with total volume and one-tap
                Apple Health logging.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              <div className="flex flex-col items-center gap-3.5" data-phone-lift>
                <PhoneFrame
                  src="/assets/screen-ongoing.jpg"
                  alt="Repday active workout Cards screen showing Barbell Row with Complete set and Complete all"
                />
                <div className="text-center max-w-xs">
                  <div className="text-sm font-extrabold text-ink">Live Cards &amp; List Mode</div>
                  <p className="text-xs mt-1 text-[#6A5934] leading-relaxed">
                    Running volume counter, Complete all, mid-workout remove, Form Coach, and
                    lock-screen rest timer.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3.5" data-phone-lift>
                <PhoneFrame
                  src="/assets/screen-complete.jpg"
                  alt="Repday Workout Complete confetti summary with 990 kg lifted and Apple Health sync"
                />
                <div className="text-center max-w-xs">
                  <div className="text-sm font-extrabold text-ink">Instant Summary &amp; Share</div>
                  <p className="text-xs mt-1 text-[#6A5934] leading-relaxed">
                    Automatically updates next week’s progressive-overload targets and logs straight
                    to Apple Health.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: 1,324 ILLUSTRATED MOVEMENTS */}
        <div id="library" className="h-0 w-full pointer-events-none" aria-hidden="true" />
        <section
          data-stack-section
          className="z-[6] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-center py-16 pb-20 sm:py-24 px-5 sm:px-10 bg-mint-card border-t border-[#C6F1DC] rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(17,22,34,0.12)]"
        >
          <div
            data-stack-inner
            className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1" data-phone-lift>
              <PhoneFrame
                src="/assets/screen-search.jpg"
                alt="Repday Exercise Library with 1,324 illustrated movements and body part, muscle, and equipment filters"
              />
            </div>

            <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-white text-[#0F766E]">
                1,324 movements built in
              </span>
              <h2 className="text-[28px] sm:text-[42px] font-extrabold tracking-[-0.035em] leading-[1.06] text-ink">
                Every movement illustrated, animated, and filterable.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#2D5947]">
                Search and filter by body part, target muscle, or equipment in a second—or skip
                building splits manually by pasting your messy Apple Notes and letting AI map every
                exercise automatically.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1 text-xs">
                <div className="rounded-2xl p-4 bg-white border border-white">
                  <div className="tabular text-xl font-black text-[#0F766E]">1,324</div>
                  <div className="font-extrabold text-ink mt-0.5">Movements</div>
                  <p className="text-[#64748B] mt-0.5">Target muscle art &amp; animations</p>
                </div>
                <div className="rounded-2xl p-4 bg-white border border-white">
                  <div className="tabular text-xl font-black text-[#0F766E]">1 paste</div>
                  <div className="font-extrabold text-ink mt-0.5">Notes import</div>
                  <p className="text-[#64748B] mt-0.5">Turn Apple Notes into splits</p>
                </div>
                <div className="rounded-2xl p-4 bg-white border border-white">
                  <div className="tabular text-xl font-black text-[#0F766E]">Mid-set</div>
                  <div className="font-extrabold text-ink mt-0.5">Swap or add</div>
                  <p className="text-[#64748B] mt-0.5">For today only or permanently</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: AI COACH + HOSTED CLAUDE MCP */}
        <div id="ai-mcp" className="h-0 w-full pointer-events-none" aria-hidden="true" />
        <McpShowcase />

        {/* SECTION 5: 4 THEMES & REST PUSH ALERTS */}
        <div id="themes" className="h-0 w-full pointer-events-none" aria-hidden="true" />
        <ThemeShowcase />

        {/* SECTION 6: TRANSPARENT PRICING */}
        <div id="pricing" className="h-0 w-full pointer-events-none" aria-hidden="true" />
        <section
          data-stack-section
          className="z-[9] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-center py-16 pb-20 sm:py-24 px-5 sm:px-10 bg-butter-card border-t border-[#F0D48B] rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(17,22,34,0.12)]"
        >
          <div
            data-stack-inner
            className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-gold text-gold-ink">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>REPDAY PLUS · INTRODUCTORY PRICING</span>
              </div>

              <h2 className="text-[30px] sm:text-[44px] font-extrabold tracking-[-0.035em] leading-[1.05] text-ink">
                Start free forever.
                <br />
                Try Plus for ₹29/month.
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#5B4C2A]">
                Track unlimited workouts and up to 6 splits completely free. Unlock AI Coach, Form
                Inspection, Cards view, Cyberpunk &amp; Platinum themes, Live Sync, and Hosted Claude
                MCP for <strong>₹29/month for your first 3 months</strong> (then ₹99/month via UPI,
                cancel anytime).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl p-4 bg-white border border-[#EFE2BE]">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#64748B]">
                    Free Forever
                  </div>
                  <div className="tabular text-2xl font-black mt-1 text-ink">
                    ₹0 <span className="text-xs font-semibold text-[#64748B]">/ month</span>
                  </div>
                  <ul className="text-xs mt-3 space-y-1.5 text-[#475569]">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-cobalt shrink-0" aria-hidden="true" />
                      Up to 6 custom splits
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-cobalt shrink-0" aria-hidden="true" />
                      Unlimited workouts &amp; Personal Bests
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-cobalt shrink-0" aria-hidden="true" />
                      Rest push alerts + Light &amp; Dark
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl p-4 bg-ink text-white">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-gold">
                    Repday Plus
                  </div>
                  <div className="tabular text-2xl font-black mt-1 flex items-baseline gap-2">
                    <span>₹29</span>
                    <span className="line-through text-sm font-semibold opacity-55">₹99</span>
                    <span className="text-xs font-semibold opacity-75">/ mo × 3 mo</span>
                  </div>
                  <ul className="text-xs mt-3 space-y-1.5 text-[#CBD5E1]">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                      Unlimited splits &amp; AI Coach
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                      Hosted MCP for Claude (17 tools)
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                      Cards view, Live Sync &amp; 4 themes
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-ink text-white hover:opacity-90 transition"
                >
                  <span>Unlock Repday Plus · ₹29/mo</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <span className="text-xs font-semibold text-[#6A5934]">
                  UPI Autopay · Cancel anytime
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center" data-phone-lift>
              <PhoneFrame
                src="/assets/screen-plus.png"
                alt="Repday Plus subscription screen showing ₹29 per month for first 3 months then ₹99 per month"
              />
            </div>
          </div>
        </section>

        {/* FINALE CTA + FOOTER SHEET WITH BORDERLESS LOOPING MASCOT VIDEO */}
        <div
          data-stack-section
          className="z-[10] -mt-6 lg:mt-0 w-full lg:min-h-[100svh] flex flex-col justify-between bg-white rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(17,22,34,0.14)]"
        >
          <section className="w-full flex-1 flex flex-col items-center justify-center py-20 sm:py-28 px-5 sm:px-10 text-center">
            <div data-stack-inner className="max-w-2xl mx-auto flex flex-col items-center">
              <video
                src="/assets/mascot-curls.mp4"
                poster="/assets/mascot-stand.jpg"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Animated Repday mascot doing bicep curls"
                className="w-60 sm:w-72 h-auto mb-6"
              />
              <h2 className="text-[28px] sm:text-[44px] font-extrabold tracking-[-0.035em] text-ink">
                Ready for your next rep?
              </h2>
              <p className="mt-3 text-sm sm:text-base max-w-md text-muted leading-relaxed">
                Open Repday right in your browser, or add it to your Home Screen on iPhone and
                Android for a native-feel gym companion.
              </p>
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-cobalt text-white shadow-[0_12px_26px_rgba(37,99,235,0.28)] hover:bg-cobalt-dark transition"
              >
                <span>Open Repday Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          <footer className="w-full py-8 px-5 sm:px-10 text-center text-xs text-[#7D8594] bg-white border-t border-[#ECEEF2]">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-ink">Repday</span>
                <span>·</span>
                <span>Built for consistency, not burnout.</span>
              </div>
              <div className="flex items-center gap-5">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink transition"
                >
                  Launch App ↗
                </a>
                <a href="#ai-mcp" className="hover:text-ink transition">
                  Hosted MCP
                </a>
                <a href="#pricing" className="hover:text-ink transition">
                  Pricing
                </a>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}
