import React, { useEffect, useState } from 'react';

const desktopConfig = {
  duration: 0.5,
  smoothWheel: true,
  wheelMultiplier: 0.1,
  touchMultiplier: 0.5,
  lerp: 0.04,
  infinite: false,
  syncTouch: false,
  easing: (t) => 1 - Math.pow(1 - t, 6)
};

function getScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / scrollable));
}

export default function SmoothScroll() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis;
    let frameId;
    let removeLenisScroll;
    let removeWheelHandler;
    let isMounted = true;

    const updateNativeProgress = () => setProgress(getScrollProgress());

    const scrollToTarget = (target, options = {}) => {
      const offset = options.offset ?? -80;
      if (window.__aigenixLenis) {
        window.__aigenixLenis.scrollTo(target, {
          offset,
          duration: options.duration ?? 1.5,
          immediate: options.immediate ?? false
        });
        return;
      }

      if (target === 0) {
        window.scrollTo({ top: 0, behavior: options.immediate ? 'auto' : 'smooth' });
        return;
      }

      const element = typeof target === 'string' ? document.querySelector(target) : target;
      if (!element) return;
      const top = element.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    };

    window.__aigenixScrollTo = scrollToTarget;

    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      scrollToTarget(href, { offset: -80, duration: 1.5 });
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('scroll', updateNativeProgress, { passive: true });
    window.addEventListener('resize', updateNativeProgress);
    updateNativeProgress();

    if (!prefersReducedMotion && window.innerWidth >= 1024) {
      const lenisPackage = 'lenis';
      import(/* @vite-ignore */ lenisPackage)
        .then((module) => {
          if (!isMounted) return;
          const Lenis = module.default || module.Lenis || module;
          lenis = new Lenis(desktopConfig);
          window.__aigenixLenis = lenis;

          const handleControlledWheel = (event) => {
            if (event.ctrlKey || event.metaKey) return;
            const scrollableTarget = event.target.closest?.('[data-lenis-prevent], textarea, select, [role="dialog"]');
            if (scrollableTarget) return;

            event.preventDefault();
            event.stopImmediatePropagation();

            const delta = Math.sign(event.deltaY) * 25;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const targetScroll = Math.max(0, Math.min(maxScroll, lenis.scroll + delta));

            lenis.scrollTo(targetScroll, {
              immediate: false,
              duration: 0.4
            });
          };

          window.addEventListener('wheel', handleControlledWheel, { passive: false, capture: true });
          removeWheelHandler = () => window.removeEventListener('wheel', handleControlledWheel, { capture: true });

          removeLenisScroll = lenis.on?.('scroll', ({ progress: scrollProgress }) => {
            setProgress(typeof scrollProgress === 'number' ? scrollProgress : getScrollProgress());
          });

          const raf = (time) => {
            lenis.raf(time);
            frameId = window.requestAnimationFrame(raf);
          };

          frameId = window.requestAnimationFrame(raf);
        })
        .catch(() => {
          window.__aigenixLenis = null;
        });
    }

    return () => {
      isMounted = false;
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', updateNativeProgress);
      window.removeEventListener('resize', updateNativeProgress);
      if (typeof removeWheelHandler === 'function') removeWheelHandler();
      if (frameId) window.cancelAnimationFrame(frameId);
      if (typeof removeLenisScroll === 'function') removeLenisScroll();
      if (lenis) lenis.destroy();
      delete window.__aigenixLenis;
      delete window.__aigenixScrollTo;
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
