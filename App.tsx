import React, { useEffect, useState } from 'react';
import Frame from './components/Frame';
import Clock from './components/Clock';
import Hero from './components/Hero';
import Night from './components/Night';
import Work from './components/Work';
import CaseSheet from './components/CaseSheet';
import Worth from './components/Worth';
import About from './components/About';
import Task from './components/Task';
import Footer from './components/Footer';
import type { Project } from './data/site';

const App: React.FC = () => {
  const [active, setActive] = useState<{ project: Project; from: HTMLElement | null } | null>(null);

  useEffect(() => {
    // The motion engine boots after React has committed the DOM. Lazy so the server render stays pure.
    let cancelled = false;
    import('./motion/setup').then(({ start }) => { if (!cancelled) start(); });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <Frame />
      <Clock />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Night />
        <Work onOpen={(project, from) => setActive({ project, from })} />
        <Worth />
        <About />
        <div className="morning" data-morning>
          <Task />
          <Footer />
        </div>
      </main>
      <CaseSheet active={active} onClose={() => setActive(null)} onOpen={(project, from) => setActive({ project, from })} />
    </>
  );
};

export default App;
