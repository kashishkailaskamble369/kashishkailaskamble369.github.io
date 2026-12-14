import { useEffect, useRef } from 'react';
import { AVAILABILITY_SHORT, LINKS } from '../data';
import { gsap, reduced, scrollToId, splitWords } from '../motion';

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);

  // intro: name, portrait and copy each animate on their own
  useEffect(() => {
    if (!ready || !root.current || reduced()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.h-name-1 .ch', { yPercent: 105, duration: 1.2, stagger: .05 })
        .from('.h-name-2 .ch', { yPercent: -105, duration: 1.2, stagger: .05 }, '<.1')
        .from('.h-portrait', { yPercent: 18, autoAlpha: 0, scale: 1.06, duration: 1.4, ease: 'expo.out' }, '<.15')
        .from(splitWords(root.current!.querySelector('.h-quote') as HTMLElement), { yPercent: 110, duration: .9, stagger: .04 }, '<.35')
        .from('.h-fade', { y: 24, autoAlpha: 0, duration: .8, stagger: .08 }, '<.2');
      // layered parallax while scrolling out of the hero
      gsap.to('.h-name-1', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.h-name-2', { xPercent: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.h-portrait', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.h-copy', { yPercent: -30, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'center center', end: 'bottom top', scrub: true } });
    }, root);
    // pointer depth
    let off = () => {};
    if (matchMedia('(hover: hover)').matches) {
      const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', root.current);
      const tos = layers.map((l) => [gsap.quickTo(l, 'x', { duration: 1, ease: 'power3' }), gsap.quickTo(l, 'y', { duration: 1, ease: 'power3' }), +(l.dataset.depth || 0)] as const);
      const mv = (e: PointerEvent) => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; tos.forEach(([tx, ty, d]) => { tx(-x * d); ty(-y * d); }); };
      addEventListener('pointermove', mv); off = () => removeEventListener('pointermove', mv);
    }
    return () => { ctx.revert(); off(); };
  }, [ready]);

  const chars = (s: string) => s.split('').map((c, i) => <span key={i} className="ch inline-block">{c}</span>);

  return (
    <section ref={root} id="top" data-tone="light" className="gridlines relative flex min-h-[100svh] flex-col overflow-hidden pt-20" aria-label="Introduction">
      <div className="h-fade mono relative z-30 mx-auto flex w-full max-w-[1500px] justify-between px-5 pt-2 text-mute md:px-10">
        <span>Business Analytics · Applied AI · Data Storytelling</span>
        <span className="hidden sm:inline">Waltham, MA · Open to relocation</span>
      </div>

      {/* oversized name behind the portrait */}
      <h1 className="pointer-events-none relative z-0 mt-4 select-none px-3 md:mt-2 md:px-8" aria-label="Kashish Kamble">
        <span data-depth="14" className="block"><span className="h-name-1 display block overflow-hidden text-[23vw] text-ink md:text-[17.5vw]">{chars('KASHISH')}</span></span>
        <span data-depth="24" className="block"><span className="h-name-2 display block overflow-hidden text-right text-[23vw] text-wine md:-mt-[1vw] md:text-[17.5vw]">{chars('KAMBLE.')}</span></span>
      </h1>

      {/* portrait */}
      <div className="pointer-events-none relative z-10 mx-auto -mt-[16vw] h-[60svh] md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:h-[88svh] md:-translate-x-1/2">
        <div data-depth="8" className="h-full"><img className="h-portrait h-full w-auto object-contain object-bottom" src="kashish-cutout.webp" alt="Kashish Kamble, smiling, in a dark blazer" width={619} height={939} fetchPriority="high" /></div>
      </div>

      {/* copy */}
      <div className="h-copy relative z-20 mx-auto -mt-[22svh] grid md:mt-auto w-full max-w-[1500px] gap-6 px-5 pb-8 md:grid-cols-2 md:px-10 md:pb-10">
        <div className="max-w-md rounded-2xl bg-ivory/85 p-4 backdrop-blur-[2px] md:bg-transparent md:p-0">
          <p className="h-quote serif-i text-[30px] leading-[1.08] text-ink md:text-[44px]">I don't just analyze data.<br />I uncover what it <span className="text-wine">means.</span></p>
          <div className="h-fade mt-5 flex flex-wrap gap-2">
            <a href="#work" data-magnetic onClick={(e) => { e.preventDefault(); scrollToId('work'); }} className="btn btn-solid">Explore my work →</a>
            <a href={LINKS.resume} data-magnetic target="_blank" rel="noopener" data-goatcounter-click="resume-download" className="btn btn-ghost bg-ivory">Download résumé</a>
            <a href={LINKS.linkedin} data-magnetic target="_blank" rel="noopener" className="btn btn-ghost bg-ivory">LinkedIn ↗</a>
          </div>
        </div>
        <div className="h-fade flex items-end justify-start md:justify-end">
          <div className="flex items-center gap-3 rounded-full border border-ink/15 bg-ivory/90 px-4 py-2.5">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" /></span>
            <span className="mono text-ink">{AVAILABILITY_SHORT} · Spring 2027 internship</span>
          </div>
        </div>
      </div>
    </section>
  );
}
