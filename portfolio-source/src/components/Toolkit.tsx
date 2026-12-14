import { useState } from 'react';
import { TOOLS, TOOL_USE } from '../data';

// Three rings of tools orbiting the portrait. Hover or focus pauses the orbit; choosing a tool shows where it was used.
const RINGS = [TOOLS.slice(0, 4), TOOLS.slice(4, 8), TOOLS.slice(8)];
const SIZES = [46, 70, 94]; // % of the stage width
const DUR = [48, 70, 95];

export default function Toolkit() {
  const [pick, setPick] = useState('Python');
  return (
    <section id="toolkit" data-tone="light" className="relative overflow-hidden bg-ivory py-24 md:py-32" aria-labelledby="tk-h">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mono text-wine">Interactive toolkit</p>
          <h2 id="tk-h" data-split-reveal className="display mt-4 text-[16vw] text-ink lg:text-[6.2vw]">Everything <span className="serif-i normal-case text-wine">in</span> orbit.</h2>
          <p data-reveal className="mt-6 max-w-sm text-lg text-ink2">No percentage bars. Pick a tool to see the project where I actually used it.</p>
          <div data-reveal className="mt-8 rounded-2xl border border-line bg-ivory2 p-5" aria-live="polite">
            <p className="mono text-coral">{pick}</p>
            <p className="mt-2 text-[17px] text-ink">{TOOL_USE[pick]}</p>
          </div>
        </div>
        <div className="orbit-wrap relative mx-auto aspect-square w-[80%] max-w-[720px] sm:w-full lg:col-span-8">
          <div className="absolute inset-[22%] overflow-hidden rounded-full bg-wine" aria-hidden="true">
            <img src="kashish-closeup.webp" alt="" loading="lazy" className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2" />
          </div>
          {RINGS.map((ring, r) => (
            <div key={r} className="orbit" style={{ width: `${SIZES[r]}%`, height: `${SIZES[r]}%` }}>
              <div className={`orbit-spin ${r % 2 ? 'rev' : ''}`} style={{ ['--dur' as string]: `${DUR[r]}s` }}>
                {ring.map((t, k) => {
                  const a = (k / ring.length) * Math.PI * 2 + r;
                  return (
                    <div key={t} className="orbit-item" style={{ transform: 'translate(-50%,-50%)', left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%` }}>
                      <div className="orbit-label" style={{ ['--dur' as string]: `${DUR[r]}s` }}>
                        <button type="button" onClick={() => setPick(t)} onFocus={() => setPick(t)} aria-pressed={pick === t}
                          className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors md:px-4 md:py-2 md:text-sm ${pick === t ? 'border-wine bg-wine text-ivory' : 'border-ink/20 bg-ivory text-ink hover:border-wine hover:text-wine'}`}>
                          {t}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* continuous typography marquee */}
      <div className="mt-20 overflow-hidden border-y border-ink bg-coral py-3 text-ivory" aria-hidden="true">
        <div className="marquee">{[...TOOLS, ...TOOLS].map((t, k) => <span key={k} className="display mx-5 whitespace-nowrap text-4xl md:text-6xl">{t} <span className="text-ink">✦</span></span>)}</div>
      </div>
      <div className="overflow-hidden border-b border-ink bg-ink py-3 text-ivory" aria-hidden="true">
        <div className="marquee rev">{[...TOOLS, ...TOOLS].map((t, k) => <span key={k} className="serif-i mx-6 whitespace-nowrap text-3xl md:text-5xl">{t} ·</span>)}</div>
      </div>
    </section>
  );
}
