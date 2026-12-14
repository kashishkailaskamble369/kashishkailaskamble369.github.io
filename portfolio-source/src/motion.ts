import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
export function startSmoothScroll() {
  if (reduced() || lenis) return lenis;
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
  // move keyboard focus with the scroll
  el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
}
export function pauseScroll(p: boolean) { if (!lenis) return; p ? lenis.stop() : lenis.start(); }

/** Wrap each line (split on \n) and word of an element's text in masks for reveal animations. */
export function splitWords(el: HTMLElement) {
  if (el.dataset.split) return Array.from(el.querySelectorAll<HTMLElement>('.split-inner'));
  el.dataset.split = '1';
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((c) => {
      if (c.nodeType === 3) {
        const parts = (c.textContent || '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const o = document.createElement('span'); o.className = 'split-line'; o.style.display = 'inline-block';
          const i = document.createElement('span'); i.className = 'split-inner'; i.textContent = p;
          o.appendChild(i); frag.appendChild(o);
        });
        c.parentNode?.replaceChild(frag, c);
      } else if (c.nodeType === 1 && (c as HTMLElement).tagName !== 'BR' && !(c as HTMLElement).classList.contains('split-line')) {
        const e = c as HTMLElement;
        // wrap inline elements (em etc.) as a single unit
        const o = document.createElement('span'); o.className = 'split-line'; o.style.display = 'inline-block';
        const i = document.createElement('span'); i.className = 'split-inner';
        e.parentNode?.insertBefore(o, e); i.appendChild(e); o.appendChild(i);
      }
    });
  };
  walk(el);
  return Array.from(el.querySelectorAll<HTMLElement>('.split-inner'));
}

/** Subtle magnetic pull for buttons (pointer devices only). */
export function magnetic(root: HTMLElement) {
  if (reduced() || !matchMedia('(hover: hover)').matches) return () => {};
  const els = Array.from(root.querySelectorAll<HTMLElement>('[data-magnetic]'));
  const offs: (() => void)[] = [];
  els.forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3' });
    const mv = (e: PointerEvent) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .25); yTo((e.clientY - r.top - r.height / 2) * .35); };
    const lv = () => { xTo(0); yTo(0); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv);
    offs.push(() => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); });
  });
  return () => offs.forEach((f) => f());
}

/** Fade/slide in everything marked [data-reveal] and split-reveal [data-split-reveal] headings. */
export function revealAll(scope: HTMLElement) {
  if (reduced()) return;
  scope.querySelectorAll<HTMLElement>('[data-split-reveal]').forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: .035, scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  scope.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  scope.querySelectorAll<HTMLElement>('[data-clip]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 80%' } });
  });
}
