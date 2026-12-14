import { useCallback, useEffect, useRef, useState } from 'react';
import Loader from './components/Loader';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Journey from './components/Journey';
import Toolkit from './components/Toolkit';
import DataLab from './components/DataLab';
import { Beyond, Contact, Recommendations } from './components/Closing';
import { ScrollTrigger, magnetic, revealAll, startSmoothScroll } from './motion';

export default function App() {
  const [ready, setReady] = useState(false);
  const main = useRef<HTMLElement>(null);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!ready || !main.current) return;
    startSmoothScroll();
    revealAll(main.current);
    const off = magnetic(document.body);
    // re-measure pinned sections once fonts and images have loaded
    const refresh = () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); };
    document.fonts?.ready.then(refresh);
    addEventListener('load', refresh);
    const t = setTimeout(refresh, 600);
    // deep links like #work or ../index.html#projects from case-study pages
    const h = location.hash.replace('#', '');
    const target = h === 'projects' ? 'work' : h;
    if (target) setTimeout(() => document.getElementById(target)?.scrollIntoView(), 300);
    return () => { off(); clearTimeout(t); removeEventListener('load', refresh); };
  }, [ready]);

  return (
    <>
      <Loader onDone={done} />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main ref={main} id="main">
        <Hero ready={ready} />
        <About />
        <Work />
        <Journey />
        <Toolkit />
        <DataLab />
        <Recommendations />
        <Beyond />
        <Contact />
      </main>
    </>
  );
}
