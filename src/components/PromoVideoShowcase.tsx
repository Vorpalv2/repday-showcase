'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

// Hosted on Vercel Blob (repday-media public store) with 1-year CDN cache & byte-range streaming.
// Override anytime via NEXT_PUBLIC_PROMO_VIDEO_URL in Vercel env vars.
const PROMO_VIDEO_URL =
  process.env.NEXT_PUBLIC_PROMO_VIDEO_URL?.trim() ||
  'https://djhuhxccbmh0emcg.public.blob.vercel-storage.com/promo/repday-promo-web.mp4';

export function PromoVideoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);
  const inViewRef = useRef(false);
  const audioUnlockedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tryAutoplay = () => {
      const v = videoRef.current;
      if (!v || userPausedRef.current) return;

      // Always attempt unmuted playback first
      v.muted = userMutedRef.current;
      v.volume = 1;
      setIsMuted(v.muted);

      const playPromise = v.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise
          .then(() => {
            if (!v.muted) {
              audioUnlockedRef.current = true;
            }
          })
          .catch(() => {
            // Browser blocked unmuted autoplay because no click/tap occurred on the tab yet.
            // Fall back to muted playback so the video still plays on scroll, and unmute immediately on first gesture.
            if (!v || userPausedRef.current) return;
            v.muted = true;
            setIsMuted(true);
            v.play().catch(() => {});
          });
      }
    };

    // Prime & unlock audio permission on the user's VERY FIRST interaction anywhere on the page
    const unlockAudioOnFirstGesture = () => {
      const v = videoRef.current;
      if (!v || userMutedRef.current) return;
      audioUnlockedRef.current = true;

      if (inViewRef.current) {
        v.muted = false;
        v.volume = 1;
        setIsMuted(false);
        if (v.paused && !userPausedRef.current) {
          v.play().catch(() => {});
        }
      } else {
        // Prime media element inside the gesture so scrolling into #promo plays unmuted cleanly
        v.muted = false;
        v.volume = 1;
        setIsMuted(false);
        const p = v.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (!inViewRef.current) {
              v.pause();
            }
          }).catch(() => {});
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const v = videoRef.current;
        if (!v) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          inViewRef.current = true;
          if (!userPausedRef.current && v.paused) {
            tryAutoplay();
          } else if (audioUnlockedRef.current && !userMutedRef.current && v.muted) {
            v.muted = false;
            setIsMuted(false);
          }
        } else if (entry.intersectionRatio < 0.15) {
          inViewRef.current = false;
          if (!v.paused) {
            v.pause();
          }
        }
      },
      { threshold: [0, 0.15, 0.35, 0.65] },
    );

    observer.observe(section);
    window.addEventListener('pointerdown', unlockAudioOnFirstGesture, {
      capture: true,
      passive: true,
      once: true,
    });
    window.addEventListener('keydown', unlockAudioOnFirstGesture, {
      capture: true,
      passive: true,
      once: true,
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointerdown', unlockAudioOnFirstGesture, true);
      window.removeEventListener('keydown', unlockAudioOnFirstGesture, true);
    };
  }, []);

  const handleVideoClick = () => {
    const v = videoRef.current;
    if (!v) return;
    // If browser forced mute before first gesture, clicking the video unmutes instead of pausing
    if (v.muted && !userMutedRef.current) {
      v.muted = false;
      v.volume = 1;
      setIsMuted(false);
      if (v.paused) {
        userPausedRef.current = false;
        v.play().catch(() => {});
      }
      return;
    }
    togglePlay();
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPausedRef.current = false;
      v.muted = userMutedRef.current;
      setIsMuted(v.muted);
      v.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    userMutedRef.current = nextMuted;
    v.muted = nextMuted;
    if (!nextMuted) v.volume = 1;
    setIsMuted(nextMuted);
    if (!nextMuted && v.paused) {
      userPausedRef.current = false;
      v.play().catch(() => {});
    }
  };

  return (
    <section
      ref={sectionRef}
      data-stack-section
      data-promo-section="true"
      className="z-[2] -mt-6 lg:mt-0 w-full h-[100svh] bg-white overflow-hidden rounded-t-[28px] sm:rounded-t-[40px] shadow-[0_-24px_60px_rgba(17,22,34,0.10)]"
    >
      <div data-stack-inner className="relative w-full h-full flex items-center justify-center">
        <video
          ref={videoRef}
          src={PROMO_VIDEO_URL}
          poster="/assets/promo-poster.jpg"
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration > 0) {
              setProgress((v.currentTime / v.duration) * 100);
            }
          }}
          onClick={handleVideoClick}
          aria-label="Repday promotional video"
          data-promo-video="true"
          className="w-full h-full object-contain cursor-pointer block"
        />

        {/* Minimal icon-only controls tucked discreetly in the bottom-right corner */}
        <div className="absolute bottom-6 right-16 sm:right-20 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-ink/75 text-white backdrop-blur-md border border-white/15 hover:bg-ink/95 transition cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-ink/75 text-white backdrop-blur-md border border-white/15 hover:bg-ink/95 transition cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Hairline live progress bar across the bottom of the section */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/10 pointer-events-none">
          <div
            className="h-full bg-cobalt transition-[width] duration-150 ease-linear"
            style={{ width: `${progress.toFixed(1)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
