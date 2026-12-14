import { useEffect, useRef, useState } from 'react';
import { CHAPTERS, PORTRAITS } from '../data';
import { gsap, ScrollTrigger, reduced } from '../motion';

export default function About() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true);
      const st = ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: 'bottom bottom',
        onUpdate: (s) => setIdx(Math.min(CHAPTERS.length - 1, Math.floor(s.progress * CHAPTERS.length))),
      });
      gsap.to('.ab-bar', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } });
      ScrollTrigger.refresh();
      return () => { st.kill(); setPinned(false); };
    });
    return () => mm.revert();
  }, []);

  // portrait change: clip-path wipe + slight scale
  useEffect(() => {
    if (!pinned || reduced()) return;
    const imgs = gsap.utils.toArray<HTMLElement>('.ab-img', root.current);
    const p = CHAPTERS[idx].portrait;
    imgs.forEach((el, i) => {
      if (i === p) gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08, zIndex: 2 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'power4.inOut', overwrite: true });
      else gsap.set(el, { zIndex: 1, delay: 1.1 });
    });
    gsap.fromTo('.ab-text > *', { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, stagger: .07, ease: 'power3.out', overwrite: true });
  }, [idx, pinned]);

  const Portrait = ({ i, cls = '' }: { i: number; cls?: string }) => {
    const pt = PORTRAITS[i];
    return pt.fit === 'photo'
      ? <img src={pt.src} alt={pt.alt} loading="lazy" className={`h-full w-full object-cover object-[50%_15%] ${cls}`} />
      : <img src={pt.src} alt={pt.alt} loading="lazy" className={`h-full w-full object-contain object-bottom ${cls}`} />;
  };

  if (!pinned) {
    // stacked version for phones and reduced motion
    return (
      <section ref={root} id="about" data-tone="light" className="relative bg-ivory px-5 py-24" aria-labelledby="ab-h">
        <p className="mono text-wine">About me — Beyond the numbers</p>
        <h2 id="ab-h" className="display mt-4 text-[17vw] text-ink">The human<br />behind the data.</h2>
        {CHAPTERS.map((c) => (
          <article key={c.n} className="mt-14 border-t border-line pt-6">
            <div className="h-72 overflow-hidden rounded-2xl bg-ivory2"><Portrait i={c.portrait} /></div>
            <p className="mono mt-5 text-mute">{c.n} · {c.kicker}</p>
            <h3 className="display mt-2 text-5xl" dangerouslySetInnerHTML={{ __html: c.title }} />
            <p className="mt-3 text-[17px] leading-relaxed text-ink2">{c.body}</p>
          </article>
        ))}
      </section>
    );
  }

  const c = CHAPTERS[idx];
  return (
    <section ref={root} id="about" data-tone="light" className="relative bg-ivory" style={{ height: `${CHAPTERS.length * 100}vh` }} aria-labelledby="ab-h">
      <div className="sticky top-0 flex h-screen overflow-hidden">
        <div className="gridlines absolute inset-0 opacity-60" aria-hidden="true" />
        {/* huge chapter number */}
        <span className="display pointer-events-none absolute -left-4 bottom-[-4vw] select-none text-[34vw] leading-none text-ink/[.05]" aria-hidden="true">{c.n}</span>
        <div className="relative mx-auto grid w-full max-w-[1500px] grid-cols-12 items-center gap-8 px-10">
          <div className="col-span-1 flex h-[60vh] flex-col items-center justify-between">
            <span className="mono [writing-mode:vertical-rl] text-mute">About — Beyond the numbers</span>
            <div className="relative h-40 w-[2px] bg-line"><div className="ab-bar absolute inset-0 origin-top scale-y-0 bg-wine" /></div>
            <span className="mono text-ink">{c.n}/0{CHAPTERS.length}</span>
          </div>
          <div className="ab-text col-span-6 max-w-xl" aria-live="polite">
            <p className="mono text-wine">{c.n} · {c.kicker}</p>
            <h2 id="ab-h" className="display mt-5 text-[6.4vw] text-ink" dangerouslySetInnerHTML={{ __html: c.title.replace('<em>', '<em class="serif-i normal-case">') }} />
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink2">{c.body}</p>
          </div>
          <div className="relative col-span-5 h-[82vh] self-end">
            <div className="absolute inset-x-6 bottom-0 top-[12%] rounded-t-[999px] bg-wine/90" aria-hidden="true" />
            {PORTRAITS.map((_, i) => (
              <div key={i} className={`ab-img absolute inset-0 ${PORTRAITS[i].fit === 'photo' ? 'inset-x-6 top-[12%] overflow-hidden rounded-t-[999px]' : ''}`} style={{ clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', zIndex: i === 0 ? 2 : 1 }}>
                <Portrait i={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
