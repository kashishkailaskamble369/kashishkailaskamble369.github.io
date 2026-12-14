import { useEffect, useRef, useState } from 'react';
import { AVAILABILITY, BEYOND, LINKS, RECOMMENDATIONS } from '../data';
import { gsap, reduced } from '../motion';

export function Recommendations() {
  const [i, setI] = useState(0);
  if (!RECOMMENDATIONS.length) return null; // shows only once real, approved quotes are added in data.ts
  const r = RECOMMENDATIONS[i];
  return (
    <section id="recommendations" data-tone="light" className="bg-ivory px-5 py-28 md:px-10" aria-labelledby="rc-h">
      <div className="mx-auto max-w-5xl">
        <h2 id="rc-h" className="mono text-wine">Recommendations</h2>
        <span className="display block text-[12rem] leading-[.6] text-coral" aria-hidden="true">“</span>
        <blockquote key={i} className="serif-i text-4xl leading-tight md:text-6xl">{r.quote}</blockquote>
        <p className="mt-6 font-semibold">{r.name} <span className="font-normal text-mute">· {r.role}</span></p>
        {RECOMMENDATIONS.length > 1 && <div className="mt-8 flex gap-2">{RECOMMENDATIONS.map((_, k) => <button key={k} aria-label={`Recommendation ${k + 1}`} aria-pressed={k === i} onClick={() => setI(k)} className={`h-2 w-10 rounded-full ${k === i ? 'bg-wine' : 'bg-line'}`} />)}</div>}
      </div>
    </section>
  );
}

export function Beyond() {
  return (
    <section id="beyond" data-tone="light" className="relative overflow-hidden bg-ivory px-5 py-24 md:px-10 md:py-32" aria-labelledby="by-h">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono text-wine">Beyond the résumé</p>
            <h2 id="by-h" data-split-reveal className="display mt-4 text-[15vw] text-ink lg:text-[6.4vw]">Off the clock, <span className="serif-i normal-case text-wine">still curious.</span></h2>
            <div data-clip className="relative mt-10 aspect-[4/5] max-w-sm overflow-hidden rounded-t-[999px] bg-wine">
              <img src="kashish-event.webp" alt="Kashish Kamble at a Brandeis event" loading="lazy" className="h-full w-full object-cover object-[50%_15%]" />
            </div>
          </div>
          <ol className="lg:col-span-7 lg:pt-6">
            {BEYOND.map((b, k) => (
              <li key={b.t} data-reveal className="group grid grid-cols-[56px_1fr] gap-4 border-t border-line py-6 md:grid-cols-[80px_1fr_1.2fr] md:items-baseline">
                <span className="mono text-mute">0{k + 1}</span>
                <h3 className="display text-5xl text-ink transition-colors group-hover:text-wine md:text-6xl">{b.t}</h3>
                <p className="col-start-2 text-[17px] text-ink2 md:col-start-3">{b.d}{b.href && <> <a href={b.href} target="_blank" rel="noopener" className="ulink font-semibold text-wine">Read them ↗</a></>}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const email = `${LINKS.email[0]}@${LINKS.email[1]}`;
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [err, setErr] = useState('');
  const t0 = useRef(Date.now());

  useEffect(() => {
    if (reduced() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ct-big', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true } });
      gsap.from('.ct-portrait', { yPercent: 25, autoAlpha: 0, ease: 'power3.out', duration: 1.2, scrollTrigger: { trigger: root.current, start: 'top 60%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr('');
    const f = e.currentTarget, fd = new FormData(f);
    const name = String(fd.get('name') || '').trim(), mail = String(fd.get('email') || '').trim(), msg = String(fd.get('message') || '').trim();
    if (!name || !msg || !/^\S+@\S+\.\S+$/.test(mail)) { setErr('Please add your name, a valid email and a message.'); return; }
    if (fd.get('company-website') || Date.now() - t0.current < 4000) { setState('sent'); return; } // spam guard
    setState('sending'); fd.delete('company-website');
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.success) throw new Error();
      setState('sent'); f.reset();
    } catch { setState('error'); setErr("This couldn't send right now. Please email me directly instead."); }
  }

  return (
    <section ref={root} id="contact" data-tone="dark" className="relative min-h-screen overflow-hidden bg-wine text-ivory" aria-labelledby="ct-h">
      <span className="ct-big display pointer-events-none absolute -left-[2vw] top-[8vh] select-none text-[30vw] leading-[.8] text-coral/35" aria-hidden="true">LET'S<br />TALK</span>
      <img src="kashish-cutout.webp" alt="" aria-hidden="true" loading="lazy" className="ct-portrait pointer-events-none absolute bottom-0 left-[37%] hidden h-[72vh] w-auto lg:block" />
      <div className="relative mx-auto grid min-h-screen max-w-[1500px] gap-10 px-5 pb-10 pt-28 md:px-10 lg:grid-cols-12">
        <div className="flex flex-col justify-end lg:col-span-5">
          <p className="mono text-ivory/70">Contact — Let's make data matter</p>
          <h2 id="ct-h" className="display mt-4 text-[14vw] leading-[.86] lg:text-[5.6vw]">Good questions.<br />Better decisions.<br /><span className="serif-i normal-case text-coral">Meaningful impact.</span></h2>
          <p className="mt-6 max-w-md text-lg text-ivory/85">{AVAILABILITY}. STEM OPT covers up to three years, with no sponsorship needed to start.</p>
        </div>
        <div className="flex flex-col justify-end lg:col-span-5 lg:col-start-8">
          <div className="rounded-2xl bg-ivory p-5 text-ink md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <a href={`mailto:${email}`} className="text-lg font-semibold underline decoration-coral decoration-2 underline-offset-4 md:text-xl">{email}</a>
              <button type="button" className="mono rounded-full bg-ink px-3 py-1.5 text-ivory" onClick={async () => { try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* ignore */ } }}>{copied ? 'Copied!' : 'Copy'}</button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a data-magnetic href={LINKS.linkedin} target="_blank" rel="noopener" className="btn btn-ghost !py-2.5 !text-sm">LinkedIn ↗</a>
              <a data-magnetic href={LINKS.github} target="_blank" rel="noopener" className="btn btn-ghost !py-2.5 !text-sm">GitHub ↗</a>
              <a data-magnetic href={LINKS.resume} target="_blank" rel="noopener" data-goatcounter-click="resume-download" className="btn btn-solid !py-2.5 !text-sm">Résumé (PDF) ↓</a>
            </div>
            {state === 'sent' ? (
              <p className="mt-6 rounded-xl bg-ivory2 p-4 font-semibold" role="status">Message sent. Thank you! I'll reply to the email you gave.</p>
            ) : (
              <form className="mt-5 grid gap-3" onSubmit={send} noValidate>
                <input type="hidden" name="access_key" value="8614e35f-fbaf-4648-b4ba-1f406344e01d" />
                <input type="hidden" name="subject" value="New message from your portfolio site" />
                <input type="hidden" name="from_name" value="kashishkamble portfolio" />
                <label className="absolute -left-[9999px]">Leave this empty <input name="company-website" tabIndex={-1} autoComplete="off" /></label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-sm font-semibold">Your name<input name="name" required autoComplete="name" className="mt-1 w-full rounded-lg border border-line bg-ivory2 px-3 py-2.5 font-normal focus:border-wine focus:outline-none" /></label>
                  <label className="text-sm font-semibold">Your email<input name="email" type="email" required autoComplete="email" className="mt-1 w-full rounded-lg border border-line bg-ivory2 px-3 py-2.5 font-normal focus:border-wine focus:outline-none" /></label>
                </div>
                <label className="text-sm font-semibold">Message<textarea name="message" required rows={3} maxLength={1000} placeholder="A role, an interview, or a coffee chat" className="mt-1 w-full rounded-lg border border-line bg-ivory2 px-3 py-2.5 font-normal focus:border-wine focus:outline-none" /></label>
                {err && <p className="text-sm font-semibold text-wine" role="alert">{err}</p>}
                <button type="submit" disabled={state === 'sending'} className="btn btn-solid justify-center">{state === 'sending' ? 'Sending…' : 'Send message'}</button>
              </form>
            )}
            <p className="mt-4 text-sm text-mute">Recruiting at Brandeis? <a className="underline" href={LINKS.handshake} target="_blank" rel="noopener">See my Handshake profile</a></p>
          </div>
        </div>
      </div>
      <footer className="relative border-t border-ivory/20">
        <div className="mx-auto flex max-w-[1500px] flex-wrap justify-between gap-3 px-5 py-6 md:px-10">
          <span className="mono text-ivory/70">© 2026 Kashish Kamble · Waltham, MA</span>
          <span className="mono text-ivory/70">Built with React, GSAP & a lot of curiosity</span>
        </div>
      </footer>
    </section>
  );
}
