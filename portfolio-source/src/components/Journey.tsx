import { useEffect, useRef, useState } from 'react';
import { JOURNEY } from '../data';
import { gsap, ScrollTrigger, reduced } from '../motion';

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true);
      const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom',
        onUpdate: (s) => setI(Math.min(JOURNEY.length - 1, Math.floor(s.progress * JOURNEY.length))) });
      ScrollTrigger.refresh();
      return () => { st.kill(); setPinned(false); };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!pinned || reduced()) return;
    gsap.fromTo('.jy-year', { yPercent: 30, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .8, ease: 'power4.out', overwrite: true });
    gsap.fromTo('.jy-card > *', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, stagger: .06, ease: 'power3.out', overwrite: true });
  }, [i, pinned]);

  if (!pinned) {
    return (
      <section ref={root} id="journey" data-tone="light" className="bg-ivory2 px-5 py-24" aria-labelledby="jy-h">
        <p className="mono text-wine">The journey</p>
        <h2 id="jy-h" className="display mt-4 text-[15vw] text-ink">From curiosity<br />to <span className="serif-i normal-case text-wine">impact.</span></h2>
        <ol className="mt-12 border-l-2 border-wine/30 pl-6">
          {JOURNEY.map((j, k) => (
            <li key={k} className="relative pb-10">
              <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 border-wine bg-ivory2" />
              <p className="display text-5xl text-wine">{j.year}</p>
              <p className="mono mt-2 text-mute">{j.kind}</p>
              <h3 className="mt-1 text-xl font-semibold">{j.title}</h3>
              <p className="text-ink2">{j.org}</p>
              <p className="mt-2 text-ink2">{j.body}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  const j = JOURNEY[i];
  return (
    <section ref={root} id="journey" data-tone="light" className="relative bg-ivory2" style={{ height: `${JOURNEY.length * 75}vh` }} aria-labelledby="jy-h">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="gridlines absolute inset-0 opacity-70" aria-hidden="true" />
        {/* oversized year in the background */}
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="jy-year display select-none text-[40vw] leading-none outline-text opacity-80">{j.year}</span>
        </div>
        {/* portrait in the foreground */}
        <img src="kashish-cutout.webp" alt="" aria-hidden="true" loading="lazy" className="absolute bottom-0 left-1/2 z-10 h-[78vh] w-auto -translate-x-1/2" />
        <div className="relative z-20 mx-auto flex h-full max-w-[1500px] items-center justify-between gap-10 px-10 pt-16">
          <div className="w-[30%]">
            <p className="mono text-wine">The journey</p>
            <h2 id="jy-h" className="display mt-4 text-[5vw] text-ink">From curiosity<br />to <span className="serif-i normal-case text-wine">impact.</span></h2>
            <ol className="mt-8 space-y-1.5">
              {JOURNEY.map((x, k) => (
                <li key={k} className={`mono flex gap-3 transition-all duration-300 ${k === i ? 'translate-x-2 text-wine' : k < i ? 'text-ink/60' : 'text-ink/30'}`}>
                  <span>{x.year}</span><span className="truncate normal-case tracking-normal">{x.org.split(' · ')[0]}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="jy-card w-[30%] rounded-2xl border border-line bg-ivory/95 p-7" aria-live="polite">
            <p className="mono text-coral">{j.kind} · {String(i + 1).padStart(2, '0')}/{String(JOURNEY.length).padStart(2, '0')}</p>
            <h3 className="display mt-3 text-[34px] leading-[1.02] text-ink">{j.title}</h3>
            <p className="mt-2 font-semibold text-wine">{j.org}</p>
            <p className="mt-3 leading-relaxed text-ink2">{j.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
