import { useEffect, useRef, useState } from 'react';

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveals every `[data-reveal]` element as it scrolls into view. Content is
 * visible by default: the hidden start state only applies once the root has
 * the `motion-ready` class, so no-JS, old browsers and reduced motion all see
 * the page as written.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    root.classList.add('motion-ready');
    return () => {
      observer.disconnect();
      root.classList.remove('motion-ready');
    };
  }, []);
}

/**
 * Depth from the pointer. An element with `data-tilt="<degrees>"` leans
 * towards the pointer while it is over it (CSS reads --tilt-ax/-ay/-angle
 * for the lean, --glare-x/-y for the light on it and --px/--py for the
 * layers inside). The root gets --hx/--hy, the pointer's place in the
 * window, which the scenery drifts against. Only with a mouse, and never
 * with reduced motion.
 */
export function usePointerDepth() {
  useEffect(() => {
    if (
      reducedMotion() ||
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    )
      return;

    const root = document.documentElement;
    const props = ['--tilt-ax', '--tilt-ay', '--tilt-angle', '--glare-x', '--glare-y', '--px', '--py'];
    let current: HTMLElement | null = null;
    let last: PointerEvent | null = null;
    let frame = 0;

    const release = () => {
      if (current) for (const prop of props) current.style.removeProperty(prop);
      current = null;
    };

    const update = () => {
      frame = 0;
      const event = last;
      if (!event) return;
      root.style.setProperty('--hx', (event.clientX / window.innerWidth - 0.5).toFixed(3));
      root.style.setProperty('--hy', (event.clientY / window.innerHeight - 0.5).toFixed(3));

      const target =
        event.target instanceof Element ? event.target.closest<HTMLElement>('[data-tilt]') : null;
      if (target !== current) release();
      if (!target) return;
      current = target;
      const box = target.getBoundingClientRect();
      const x = Math.min(0.5, Math.max(-0.5, (event.clientX - box.left) / box.width - 0.5));
      const y = Math.min(0.5, Math.max(-0.5, (event.clientY - box.top) / box.height - 0.5));
      const max = Number(target.dataset.tilt) || 6;
      target.style.setProperty('--tilt-ax', (-y).toFixed(3));
      target.style.setProperty('--tilt-ay', x.toFixed(3));
      target.style.setProperty('--tilt-angle', `${(Math.hypot(x, y) * 2 * max).toFixed(2)}deg`);
      target.style.setProperty('--glare-x', `${((x + 0.5) * 100).toFixed(1)}%`);
      target.style.setProperty('--glare-y', `${((y + 0.5) * 100).toFixed(1)}%`);
      target.style.setProperty('--px', (x * 2).toFixed(3));
      target.style.setProperty('--py', (y * 2).toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      last = null;
      release();
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
      release();
      root.style.removeProperty('--hx');
      root.style.removeProperty('--hy');
    };
  }, []);
}

export const motionAllowed = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && !reducedMotion();

/** True once the element has scrolled into view (immediately without IntersectionObserver). */
export function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

/** Counts up to `value` when scrolled into view. Screen readers get the final value. */
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1200,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reducedMotion() || typeof requestAnimationFrame === 'undefined') {
      setShown(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setShown(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {prefix}
        {shown.toLocaleString('en-US')}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {value.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  );
}
