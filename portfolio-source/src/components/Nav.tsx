import { useEffect, useState } from 'react';
import { LINKS } from '../data';
import { scrollToId } from '../motion';

const ITEMS = [['about', 'About'], ['work', 'Work'], ['journey', 'Journey'], ['toolkit', 'Toolkit'], ['lab', 'Data lab'], ['contact', 'Contact']] as const;

export default function Nav() {
  const [active, setActive] = useState('');
  const [prog, setProg] = useState(0);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProg(h > 0 ? scrollY / h : 0);
      let cur = '';
      for (const [id] of ITEMS) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .4) cur = id; }
      setActive(cur);
      // switch nav colour over dark sections
      const probe = document.elementsFromPoint(innerWidth / 2, 36).find((e) => (e as HTMLElement).dataset?.tone);
      setDark((probe as HTMLElement | undefined)?.dataset.tone === 'dark');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); scrollToId(id); };
  const fg = dark ? 'text-ivory' : 'text-ink';

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded focus:bg-ivory focus:p-3">Skip to content</a>
      <div className="fixed left-0 top-0 z-[80] h-[3px] bg-coral" style={{ width: `${prog * 100}%` }} aria-hidden="true" />
      <header className={`fixed inset-x-0 top-0 z-[70] transition-colors duration-300 ${fg}`}>
        <nav className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:h-20 md:px-10" aria-label="Main">
          <a href="#top" onClick={go('top')} className="display text-2xl tracking-wide md:text-3xl" aria-label="Kashish Kamble, back to top">KK<span className="text-coral">.</span></a>
          <ul className="hidden gap-7 lg:flex">
            {ITEMS.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} onClick={go(id)} aria-current={active === id ? 'true' : undefined}
                className={`mono relative py-1 transition-opacity ${active === id ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}>
                {label}{active === id && <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-coral" />}
              </a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href={LINKS.resume} target="_blank" rel="noopener" data-goatcounter-click="resume-download" className={`btn !py-2 !text-sm ${dark ? 'btn-light' : 'btn-solid'}`}>Résumé ↓</a>
            <button className="mono rounded-full border border-current px-4 py-2 lg:hidden" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
          </div>
        </nav>
        {open && (
          <div id="mnav" className="fixed inset-0 top-16 z-[69] bg-ivory px-6 pt-6 text-ink lg:hidden">
            <ul className="flex flex-col gap-2">
              {ITEMS.map(([id, label]) => <li key={id}><a href={`#${id}`} onClick={go(id)} className="display block text-6xl">{label}</a></li>)}
            </ul>
            <div className="mono mt-8 flex gap-5"><a href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a><a href={LINKS.github} target="_blank" rel="noopener">GitHub ↗</a></div>
          </div>
        )}
      </header>
    </>
  );
}
