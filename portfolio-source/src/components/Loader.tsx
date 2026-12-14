import { useEffect, useRef, useState } from 'react';
import { gsap, reduced } from '../motion';

/** Short intro: counter 0→100 with data points, then a mask reveal.
 *  About 1.6 s, once per browser session, no "skip" button needed. Click or any key ends it early. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [show] = useState(() => {
    try { return !reduced() && !sessionStorage.getItem('kk-intro'); } catch { return !reduced(); }
  });

  useEffect(() => {
    if (!show) { onDone(); return; }
    try { sessionStorage.setItem('kk-intro', '1'); } catch { /* private mode */ }
    document.documentElement.style.overflow = 'hidden';
    const c = { v: 0 };
    const finish = () => {
      tl.progress(1);
    };
    const tl = gsap.timeline({ onComplete: () => { document.documentElement.style.overflow = ''; onDone(); } });
    tl.to(c, { v: 100, duration: 1.15, ease: 'power2.inOut', onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(c.v)).padStart(3, '0'); } })
      .to('.ld-dot', { opacity: 1, attr: { r: (i: number) => (i % 4 === 0 ? 4 : 2.5) }, stagger: { each: .03, from: 'start' }, duration: .3, ease: 'back.out(3)' }, 0)
      .to('.ld-line', { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.05)
      .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: .9, ease: 'power4.inOut' }, '+=0.12');
    window.addEventListener('pointerdown', finish, { once: true });
    window.addEventListener('keydown', finish, { once: true });
    return () => { window.removeEventListener('pointerdown', finish); window.removeEventListener('keydown', finish); tl.kill(); document.documentElement.style.overflow = ''; };
  }, [show, onDone]);

  if (!show) return null;
  const pts = Array.from({ length: 22 }, (_, i) => ({ x: 20 + i * 27, y: 70 - Math.sin(i * .55) * 22 - i * 1.6 + (i % 3) * 5 }));
  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 text-ivory md:p-10" style={{ clipPath: 'inset(0% 0% 0% 0%)' }} aria-hidden="true">
      <div className="mono flex justify-between text-ivory/60"><span>Kashish Kamble</span><span>Portfolio · 2026/27</span></div>
      <div className="mx-auto w-full max-w-xl">
        <svg viewBox="0 0 620 110" className="w-full overflow-visible">
          <polyline className="ld-line" points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#FF574D" strokeWidth="1.5" strokeDasharray="800" strokeDashoffset="800" />
          {pts.map((p, i) => <circle key={i} className="ld-dot" cx={p.x} cy={p.y} r={0} fill={i % 4 === 0 ? '#FF574D' : '#F5F2EA'} opacity="0" />)}
        </svg>
        <p className="serif-i mt-6 text-center text-2xl text-ivory/90 md:text-3xl">Making sense of the extraordinary.</p>
      </div>
      <div className="flex items-end justify-between">
        <span className="mono text-ivory/50">Loading the story</span>
        <span ref={num} className="display text-[22vw] leading-none text-ivory md:text-[11vw]">000</span>
      </div>
    </div>
  );
}
