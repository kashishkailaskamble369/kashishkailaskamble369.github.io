import { useMemo, useState } from 'react';

// ILLUSTRATIVE DATA ONLY — invented numbers for a demo of the kind of
// stocking decision I made at Shakti Traders. Not real company figures.
const LINES = [
  { name: 'Cooking oil', stock: 1800, daily: 95, festive: 1.9, lead: 6, margin: 4.2 },
  { name: 'Rice, 25 kg bags', stock: 420, daily: 18, festive: 1.6, lead: 9, margin: 38 },
  { name: 'Sugar', stock: 1100, daily: 70, festive: 2.2, lead: 5, margin: 3.1 },
  { name: 'Wheat flour', stock: 900, daily: 40, festive: 1.4, lead: 7, margin: 5.5 },
  { name: 'Pulses', stock: 600, daily: 22, festive: 1.5, lead: 12, margin: 9.8 },
  { name: 'Spices', stock: 350, daily: 9, festive: 2.6, lead: 14, margin: 21 },
];
const REGIONS = { 'All stores': 1, North: 0.85, West: 1.25, South: 1.05 } as const;
type Region = keyof typeof REGIONS;

export default function DataLab() {
  const [region, setRegion] = useState<Region>('All stores');
  const [festive, setFestive] = useState(true);
  const [buffer, setBuffer] = useState(3);

  const rows = useMemo(() => LINES.map((l) => {
    const demand = l.daily * REGIONS[region] * (festive ? l.festive : 1);
    const cover = l.stock / demand;
    const needBy = l.lead + buffer;
    return { ...l, demand, cover, needBy, gap: cover - needBy, risk: demand * l.margin };
  }), [region, festive, buffer]);

  const max = Math.max(30, ...rows.map((r) => Math.max(r.cover, r.needBy))) * 1.05;
  const atRisk = rows.filter((r) => r.gap < 0).sort((a, b) => b.risk - a.risk);
  const marginRisk = atRisk.reduce((s, r) => s + r.risk, 0);
  const tight = rows.filter((r) => r.gap >= 0 && r.gap < 3);

  const insight = atRisk.length === 0
    ? `Every line covers its ${buffer}-day safety buffer plus supplier lead time. ${tight.length ? `Keep an eye on ${tight.map((t) => t.name.toLowerCase()).join(' and ')}: less than 3 days of slack.` : 'No reorder needed this week.'}`
    : `${atRisk.length} of ${rows.length} lines will run out before a new order can arrive. Reorder ${atRisk[0].name.toLowerCase()} first: it puts the most margin at risk, about $${Math.round(atRisk[0].risk).toLocaleString()} a day.${festive ? ' Festive demand is what tips it over, so the order size matters more than usual.' : ''}`;

  const Seg = <T extends string>({ opts, val, set, label }: { opts: readonly T[]; val: T; set: (v: T) => void; label: string }) => (
    <fieldset><legend className="mono mb-2 text-ivory/55">{label}</legend>
      <div className="flex flex-wrap gap-1.5">{opts.map((o) => (
        <button key={o} type="button" aria-pressed={val === o} onClick={() => set(o)}
          className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${val === o ? 'border-coral bg-coral text-ink' : 'border-ivory/25 text-ivory hover:border-ivory'}`}>{o}</button>
      ))}</div>
    </fieldset>
  );

  return (
    <section id="lab" data-tone="dark" className="relative overflow-hidden bg-wine py-24 text-ivory md:py-32" aria-labelledby="lab-h">
      <div className="gridlines-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono text-ivory/70">An interactive data experience</p>
            <h2 id="lab-h" data-split-reveal className="display mt-4 text-[15vw] lg:text-[6vw]">Which shelf runs <span className="serif-i normal-case text-coral">empty</span> first?</h2>
            <p data-reveal className="mt-6 max-w-md text-lg text-ivory/80">A small version of a decision I made every week in operations. Change the region, the season or the safety buffer, and watch the answer move.</p>
            <p data-reveal className="mono mt-4 inline-block rounded bg-ink/30 px-2 py-1 text-[10.5px] text-ivory/80">Illustrative data · invented for this demo · not real company figures</p>
          </div>
          <div className="space-y-5 lg:col-span-7 lg:pt-8">
            <Seg label="Region" opts={Object.keys(REGIONS) as Region[]} val={region} set={setRegion} />
            <Seg label="Season" opts={['Regular', 'Festive'] as const} val={festive ? 'Festive' : 'Regular'} set={(v) => setFestive(v === 'Festive')} />
            <label className="block"><span className="mono text-ivory/55">Safety buffer: <b className="text-ivory">{buffer} days</b></span>
              <input type="range" min={0} max={10} value={buffer} onChange={(e) => setBuffer(+e.target.value)} className="mt-2 w-full max-w-md" aria-label="Safety buffer in days" />
            </label>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <figure className="rounded-2xl bg-ivory p-5 text-ink md:p-7 lg:col-span-8">
            <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold">Days of stock left vs. days needed until a new order lands</span>
              <span className="mono flex gap-4 text-[10px] text-mute"><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-ink align-middle" />Days left</span><span><i className="mr-1 inline-block h-2.5 w-[3px] bg-coral align-middle" />Lead time + buffer</span></span>
            </figcaption>
            <ul className="space-y-4">
              {rows.map((r) => (
                <li key={r.name} className="grid grid-cols-[110px_1fr_64px] items-center gap-3 text-sm md:grid-cols-[150px_1fr_80px]">
                  <span className="font-medium">{r.name}</span>
                  <div className="relative h-7 rounded bg-ivory2">
                    <div className={`absolute inset-y-0 left-0 rounded transition-[width,background-color] duration-700 ease-out ${r.gap < 0 ? 'bg-wine' : r.gap < 3 ? 'bg-ink/60' : 'bg-ink'}`} style={{ width: `${(r.cover / max) * 100}%` }} />
                    <div className="absolute -inset-y-1 w-[3px] bg-coral transition-[left] duration-700 ease-out" style={{ left: `${(r.needBy / max) * 100}%` }} />
                  </div>
                  <span className={`mono text-right text-[11px] ${r.gap < 0 ? 'font-bold text-wine' : 'text-ink2'}`}>{r.cover.toFixed(1)} d{r.gap < 0 ? ' ⚠' : ''}</span>
                </li>
              ))}
            </ul>
          </figure>
          <div className="flex flex-col gap-4 lg:col-span-4" aria-live="polite">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-ivory/25 p-5"><b className="display block text-6xl">{atRisk.length}<span className="text-3xl text-ivory/50">/{rows.length}</span></b><span className="mono text-[10px] text-ivory/70">lines will stock out</span></div>
              <div className="rounded-2xl border border-ivory/25 p-5"><b className="display block text-6xl">${Math.round(marginRisk).toLocaleString()}</b><span className="mono text-[10px] text-ivory/70">margin at risk / day</span></div>
            </div>
            <div className="flex-1 rounded-2xl bg-ink p-6">
              <p className="mono text-coral">The insight</p>
              <p className="serif-i mt-3 text-2xl leading-snug text-ivory md:text-[28px]">{insight}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
