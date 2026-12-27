'use client';

import { useEffect, useRef, useState } from 'react';

// Exact geometry from our stabilized 260x360 frames packed into a 5x2 sprite sheet (10 clean uncut frames):
// - Top rope center sits at x = 96 / 260 (36.92%)
// - Bottom rope center sits at x = 90 / 260 (34.62%)
// - Rope tile width is 30 / 260 (11.54%)
const TOP_ROPE_CENTER_PCT = (96 / 260) * 100;
const BOT_ROPE_CENTER_PCT = (90 / 260) * 100;
const ROPE_WIDTH_PCT = (30 / 260) * 100;

const SHEET_COLS = 5;
const SHEET_ROWS = 2;
const PING_PONG_FRAMES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2, 1] as const;
const CYCLE_LEN = PING_PONG_FRAMES.length;
const PX_PER_FRAME = 14;

export function RopeClimberScrollbar() {
  const trackRef = useRef<HTMLDivElement>(null);
  const topRopeRef = useRef<HTMLDivElement>(null);
  const botRopeRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const lastFrameRef = useRef(-1);
  const lastAriaPctRef = useRef(-1);
  const hasOverflowRef = useRef(true);

  // Cached layout metrics — updated only on mount/resize so scroll ticks perform ZERO layout reads
  const metricsRef = useRef({
    maxScroll: 1,
    trackHeight: 800,
    thumbHeight: 78,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = media.matches;

    const applyFrame = (frameIndex: number) => {
      const sprite = spriteRef.current;
      if (!sprite || frameIndex === lastFrameRef.current) return;
      lastFrameRef.current = frameIndex;
      const col = frameIndex % SHEET_COLS;
      const row = Math.floor(frameIndex / SHEET_COLS);
      const bgX = (col / (SHEET_COLS - 1)) * 100;
      const bgY = (row / (SHEET_ROWS - 1)) * 100;
      sprite.style.backgroundPosition = `${bgX.toFixed(4)}% ${bgY.toFixed(4)}%`;
      sprite.setAttribute('data-frame', String(frameIndex));
    };

    const syncPosition = () => {
      rafRef.current = null;
      const track = trackRef.current;
      const thumb = thumbRef.current;
      const topRope = topRopeRef.current;
      const botRope = botRopeRef.current;
      if (!track || !thumb) return;

      const { maxScroll, trackHeight, thumbHeight } = metricsRef.current;
      if (maxScroll <= 1) return;

      const scrollY = Math.min(maxScroll, Math.max(0, window.scrollY));
      const progress = scrollY / maxScroll;
      const travel = Math.max(0, trackHeight - thumbHeight);
      const y = progress * travel;

      // 100% GPU compositor-only transforms — zero height/top layout writes during scroll
      thumb.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;

      if (topRope) {
        topRope.style.transform = `translate3d(-50%, ${(y + 3).toFixed(2)}px, 0)`;
      }
      if (botRope) {
        botRope.style.transform = `translate3d(-50%, ${(y + thumbHeight - 2).toFixed(2)}px, 0)`;
      }

      const step = Math.floor(scrollY / PX_PER_FRAME);
      const cyclePos = ((step % CYCLE_LEN) + CYCLE_LEN) % CYCLE_LEN;
      const frameIndex = reducedMotionRef.current ? 0 : PING_PONG_FRAMES[cyclePos];
      applyFrame(frameIndex);

      const pct = Math.round(progress * 100);
      if (pct !== lastAriaPctRef.current) {
        lastAriaPctRef.current = pct;
        track.setAttribute('aria-valuenow', String(pct));
      }
    };

    const scheduleSync = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(syncPosition);
      }
    };

    const measureMetrics = () => {
      const track = trackRef.current;
      const thumb = thumbRef.current;
      const docEl = document.documentElement;
      const maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);
      const trackHeight = track?.clientHeight || window.innerHeight;
      const thumbHeight = thumb?.offsetHeight || 78;

      metricsRef.current = { maxScroll, trackHeight, thumbHeight };

      const overflow = maxScroll > 1;
      if (overflow !== hasOverflowRef.current) {
        hasOverflowRef.current = overflow;
        setHasOverflow(overflow);
      }
      scheduleSync();
    };

    let measureTimer: number | null = null;
    let lastWidth = window.innerWidth;
    const onResize = () => {
      // On mobile browsers, ignore tiny URL-bar-only height changes while actively scrolling,
      // or debounce measurements cleanly so we never cause mid-flick layout thrashing.
      const widthChanged = window.innerWidth !== lastWidth;
      lastWidth = window.innerWidth;
      if (measureTimer !== null) window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(
        () => {
          measureTimer = null;
          measureMetrics();
        },
        widthChanged ? 40 : 180,
      );
    };

    const onMediaChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      lastFrameRef.current = -1;
      scheduleSync();
    };
    media.addEventListener('change', onMediaChange);

    measureMetrics();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(document.documentElement);

    return () => {
      if (measureTimer !== null) window.clearTimeout(measureTimer);
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scrollToClientY = (clientY: number, immediate: boolean) => {
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const { maxScroll, thumbHeight } = metricsRef.current;
    const travel = Math.max(1, rect.height - thumbHeight);
    const offsetY = clientY - rect.top - thumbHeight / 2;
    const progress = Math.min(1, Math.max(0, offsetY / travel));
    const targetTop = progress * maxScroll;

    const event = new CustomEvent('repday:scrollto', {
      detail: { top: targetTop, immediate },
      cancelable: true,
    });
    const handled = !window.dispatchEvent(event);
    if (!handled) {
      window.scrollTo({ top: targetTop, behavior: immediate ? 'auto' : 'smooth' });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    draggingRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrollToClientY(e.clientY, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    e.preventDefault();
    scrollToClientY(e.clientY, true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  if (!hasOverflow) return null;

  return (
    <div
      ref={trackRef}
      role="scrollbar"
      aria-label="Page scroll progress"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      data-rope-scrollbar="true"
      className="fixed top-0 bottom-0 right-0.5 sm:right-1.5 z-50 w-[44px] sm:w-[56px] overflow-hidden select-none pointer-events-none"
    >
      {/* Interactive full-height rope click/drag hit zone */}
      <div
        data-rope-track-hit="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ left: `${TOP_ROPE_CENTER_PCT}%` }}
        className={`absolute top-0 bottom-0 -translate-x-1/2 w-6 pointer-events-auto touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-pointer'
        }`}
      />

      {/* Upper seamless braided rope (anchored above viewport, GPU-translated down to climber's hands) */}
      <div
        ref={topRopeRef}
        data-rope-top="true"
        style={{
          left: `${TOP_ROPE_CENTER_PCT}%`,
          width: `${ROPE_WIDTH_PCT}%`,
          bottom: '100%',
          height: '100%',
          transform: 'translate3d(-50%, 3px, 0)',
          backgroundImage: "url('/assets/rope-tile.png')",
          backgroundRepeat: 'repeat-y',
          backgroundSize: '100% auto',
          backgroundPosition: 'bottom center',
        }}
        className="absolute will-change-transform pointer-events-none drop-shadow-[0_0_2px_rgba(255,255,255,0.45)] drop-shadow-[0_2px_5px_rgba(17,22,34,0.2)]"
      />

      {/* Lower seamless braided rope (GPU-translated down from climber's feet to viewport floor) */}
      <div
        ref={botRopeRef}
        data-rope-bottom="true"
        style={{
          left: `${BOT_ROPE_CENTER_PCT}%`,
          width: `${ROPE_WIDTH_PCT}%`,
          top: 0,
          height: '100%',
          transform: 'translate3d(-50%, 76px, 0)',
          backgroundImage: "url('/assets/rope-tile.png')",
          backgroundRepeat: 'repeat-y',
          backgroundSize: '100% auto',
          backgroundPosition: 'top center',
        }}
        className="absolute will-change-transform pointer-events-none drop-shadow-[0_0_2px_rgba(255,255,255,0.45)] drop-shadow-[0_2px_5px_rgba(17,22,34,0.2)]"
      />

      {/* Scroll-scrubbed sprite climber thumb (sleek half size: 56x78 on desktop, static when idle) */}
      <div
        ref={thumbRef}
        data-rope-climber="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`absolute top-0 left-0 w-full aspect-[260/360] pointer-events-auto touch-none will-change-transform ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          ref={spriteRef}
          aria-hidden="true"
          data-rope-climber-sprite="true"
          data-frame="0"
          style={{
            backgroundImage: "url('/assets/mascot-climb-sheet.webp')",
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${SHEET_COLS * 100}% ${SHEET_ROWS * 100}%`,
            backgroundPosition: '0% 0%',
          }}
          className={`w-full h-full select-none pointer-events-none transition-transform duration-150 drop-shadow-[0_0_2px_rgba(255,255,255,0.5)] drop-shadow-[0_4px_10px_rgba(17,22,34,0.25)] ${
            isDragging ? 'scale-[1.08]' : 'hover:scale-[1.05]'
          }`}
        />
      </div>
    </div>
  );
}
