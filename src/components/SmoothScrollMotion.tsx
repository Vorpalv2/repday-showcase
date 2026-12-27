'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function SmoothScrollMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    // Shared gentle hero intro on all devices when reduced motion is not requested
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-hero-stagger]', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });

    // Desktop fine-pointer ONLY: Lenis smooth wheel + sticky overlapping curtain depth motion.
    // Mobile / coarse touch devices keep pure native 120Hz inertial touch scrolling with zero jitter.
    mm.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      const stackSections = gsap.utils.toArray<HTMLElement>('[data-stack-section]');

      const updateStackOffsets = () => {
        const vh = window.innerHeight;
        stackSections.forEach((section) => {
          const height = section.offsetHeight;
          const offset = Math.min(0, Math.round(vh - height));
          section.style.setProperty('--stack-top', `${offset}px`);
        });
      };

      updateStackOffsets();

      let refreshTimer: number | null = null;
      const scheduleRefresh = () => {
        if (refreshTimer !== null) window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => {
          refreshTimer = null;
          updateStackOffsets();
          ScrollTrigger.refresh();
        }, 140);
      };

      const resizeObserver = new ResizeObserver(scheduleRefresh);
      stackSections.forEach((section) => resizeObserver.observe(section));
      window.addEventListener('resize', scheduleRefresh, { passive: true });

      // Overlapping curtain depth recession on desktop sticky sheets
      stackSections.forEach((section, index) => {
        const nextSection = stackSections[index + 1];
        if (!nextSection) return;
        const inner = section.querySelector<HTMLElement>('[data-stack-inner]');
        if (!inner) return;

        gsap.fromTo(
          inner,
          { scale: 1, y: 0, opacity: 1 },
          {
            scale: 0.93,
            y: -28,
            opacity: 0.42,
            ease: 'none',
            scrollTrigger: {
              trigger: nextSection,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      // Subtle floating lift on phone frames on desktop
      gsap.utils.toArray<HTMLElement>('[data-phone-lift]').forEach((phone) => {
        gsap.fromTo(
          phone,
          { y: 18 },
          {
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: phone,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          },
        );
      });

      // Smooth anchor navigation via Lenis
      const handleAnchorClick = (event: MouseEvent) => {
        const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!target) return;
        const hash = target.getAttribute('href');
        if (!hash || hash === '#') return;
        const dest = document.querySelector<HTMLElement>(hash);
        if (!dest) return;
        event.preventDefault();
        lenis.scrollTo(dest, { offset: hash === '#top' ? 0 : -12 });
      };
      document.addEventListener('click', handleAnchorClick);

      // Sync custom RopeClimberScrollbar drag/click requests with Lenis
      const handleCustomScrollTo = (event: Event) => {
        const custom = event as CustomEvent<{ top: number; immediate?: boolean }>;
        if (typeof custom.detail?.top !== 'number') return;
        event.preventDefault();
        lenis.scrollTo(custom.detail.top, { immediate: Boolean(custom.detail.immediate) });
      };
      window.addEventListener('repday:scrollto', handleCustomScrollTo);

      const handleVisibility = () => {
        if (document.hidden) lenis.stop();
        else lenis.start();
      };
      document.addEventListener('visibilitychange', handleVisibility);

      document.fonts?.ready?.then(scheduleRefresh).catch(() => {});

      return () => {
        if (refreshTimer !== null) window.clearTimeout(refreshTimer);
        document.removeEventListener('click', handleAnchorClick);
        window.removeEventListener('repday:scrollto', handleCustomScrollTo);
        window.removeEventListener('visibilitychange', handleVisibility);
        window.removeEventListener('resize', scheduleRefresh);
        resizeObserver.disconnect();
        gsap.ticker.remove(onTick);
        lenis.destroy();
      };
    });

    // Clean native smooth anchor jumps on mobile/touch (no global CSS scroll-behavior interference)
    mm.add('(max-width: 1023px), (pointer: coarse)', () => {
      const handleAnchorClick = (event: MouseEvent) => {
        const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!target) return;
        const hash = target.getAttribute('href');
        if (!hash || hash === '#') return;
        const dest = document.querySelector<HTMLElement>(hash);
        if (!dest) return;
        event.preventDefault();
        const top =
          hash === '#top' ? 0 : Math.max(0, dest.getBoundingClientRect().top + window.scrollY - 72);
        window.scrollTo({ top, behavior: 'smooth' });
      };
      document.addEventListener('click', handleAnchorClick);
      return () => {
        document.removeEventListener('click', handleAnchorClick);
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
