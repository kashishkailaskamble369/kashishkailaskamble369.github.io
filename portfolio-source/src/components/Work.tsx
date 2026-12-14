import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type Project } from '../data';
import { VIS } from '../visuals';
import { gsap } from '../motion';

const ext = (h: string) => /^https?:/.test(h);

function Panel({ p, horizontal }: { p: Project; horizontal: boolean }) {
  return (
    <article className={`wk-panel relative flex shrink-0 items-center ${horizontal ? 'h-screen w-screen px-10 pt-20 xl:px-16' : 'w-full border-t border-ivory/15 px-5 py-16'}`} aria-labelledby={`p-${p.k}`}>
      {horizontal && <span className="display pointer-events-none absolute right-6 top-14 select-none text-[22vw] leading-none text-ivory/[.04]" aria-hidden="true">{p.n}</span>}
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="mono text-coral">{p.n} / 0{PROJECTS.length} · {p.when}</p>
          <h3 id={`p-${p.k}`} className="wk-title display mt-4 text-[13vw] text-ivory lg:text-[clamp(52px,5.2vw,96px)]">{p.title}</h3>
          <p className="serif-i mt-2 text-2xl text-coral lg:text-3xl">{p.tag}</p>
          <dl className="mt-6 space-y-4 text-[15px] leading-relaxed text-ivory/80">
            <div><dt className="mono text-ivory/45">The business problem</dt><dd className="mt-1">{p.problem}</dd></div>
            <div><dt className="mono text-ivory/45">My approach</dt><dd className="mt-1">{p.approach}</dd></div>
            <div><dt className="mono text-ivory/45">My contribution</dt><dd className="mt-1">{p.contribution}</dd></div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <div className="wk-vis vis overflow-hidden rounded-2xl bg-ivory p-3" dangerouslySetInnerHTML={{ __html: VIS[p.k] || '' }} />
          {p.stat && (
            <div className="mt-4 grid grid-cols-3 border-y border-ivory/15">
              {p.stat.map((s) => <div key={s.l} className="py-3 pr-2"><b className="display block text-3xl text-ivory lg:text-4xl">{s.v}</b><span className="mono text-[10px] text-ivory/55">{s.l}</span></div>)}
            </div>
          )}
          <div className="mt-4 grid gap-4 text-[15px] leading-relaxed sm:grid-cols-2">
            <div><p className="mono text-ivory/45">Findings</p><p className="mt-1 text-ivory/85">{p.findings}</p></div>
            <div><p className="mono text-ivory/45">Business implication</p><p className="mt-1 text-ivory/85">{p.implication}</p></div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tools and methods">{p.tools.map((t) => <li key={t} className="mono rounded-full border border-ivory/25 px-2.5 py-1 text-[10px] text-ivory/80">{t}</li>)}</ul>
            {p.links.map((l) => <a key={l.href} href={l.href} {...(ext(l.href) ? { target: '_blank', rel: 'noopener' } : {})} className="ulink text-sm font-semibold text-ivory">{l.label} {ext(l.href) ? '↗' : '→'}</a>)}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [horizontal, setH] = useState(false);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => { setH(true); return () => setH(false); });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!horizontal || !track.current) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.wk-panel');
      const dist = () => track.current!.scrollWidth - innerWidth;
      const tween = gsap.to(track.current, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root.current, pin: true, scrub: 1, start: 'top top', end: () => '+=' + dist(), invalidateOnRefresh: true,
          snap: { snapTo: 1 / panels.length, duration: { min: .2, max: .6 }, ease: 'power2.inOut' },
          onUpdate: (s) => setCur(Math.round(s.progress * panels.length)) },
      });
      // each project animates in as it slides into view
      panels.forEach((pn) => {
        const st = { trigger: pn, containerAnimation: tween, start: 'left 75%', toggleActions: 'play none none reverse' } as const;
        gsap.from(pn.querySelector('.wk-title'), { yPercent: 60, autoAlpha: 0, duration: .9, ease: 'power4.out', scrollTrigger: st });
        gsap.fromTo(pn.querySelector('.wk-vis'), { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut', scrollTrigger: st });
      });
    }, root);
    return () => ctx.revert();
  }, [horizontal]);

  return (
    <section ref={root} id="work" data-tone="dark" className="relative overflow-hidden bg-ink text-ivory" aria-labelledby="wk-h">
      <div className="gridlines-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div ref={track} className={`relative ${horizontal ? 'flex h-screen w-max' : ''}`}>
        {/* opening slide */}
        <div className={`relative flex shrink-0 flex-col justify-center overflow-hidden ${horizontal ? 'h-screen w-[80vw] px-16 pt-20' : 'px-5 pb-6 pt-24'}`}>
          <p className="mono text-coral">Selected work · 0{PROJECTS.length} projects</p>
          <h2 id="wk-h" className="display mt-4 text-[19vw] leading-[.82] lg:text-[12vw]">Ideas<br /><span className="serif-i text-coral">into</span> impact.</h2>
          <p className="mt-6 max-w-md text-lg text-ivory/70">Each one starts with a business question and ends with a decision someone can make. Real numbers, real links, and what the data can't prove.</p>
          {horizontal && <p className="mono mt-10 flex items-center gap-3 text-ivory/50">Keep scrolling <span className="inline-block h-px w-16 bg-ivory/40" /> →</p>}
          {horizontal && <img src="kashish-cutout.webp" alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-[62vh] w-auto opacity-90 grayscale-[.2]" loading="lazy" />}
        </div>
        {PROJECTS.map((p) => <Panel key={p.k} p={p} horizontal={horizontal} />)}
      </div>
      {horizontal && (
        <div className="pointer-events-none absolute bottom-6 left-10 right-10 z-10 flex items-center gap-4" aria-hidden="true">
          <span className="mono text-ivory/60">{String(Math.max(1, Math.min(cur, PROJECTS.length))).padStart(2, '0')}</span>
          <div className="relative h-px flex-1 bg-ivory/20"><div className="absolute inset-y-0 left-0 bg-coral transition-[width] duration-300" style={{ width: `${(cur / PROJECTS.length) * 100}%` }} /></div>
          <span className="mono text-ivory/60">0{PROJECTS.length}</span>
        </div>
      )}
    </section>
  );
}
