import React, { useEffect, useRef, useState } from 'react';
import { nav, site } from '../data/site';

const Roll: React.FC<{ text: string }> = ({ text }) => (
  <>
    <span>{text}</span>
    <span aria-hidden="true">{text}</span>
  </>
);

// The four-corner frame: name top-left, nav + call top-right. On phones a Menu button opens a
// full-screen overlay (focus trapped, Escape closes). The clock lives bottom-left (Clock.tsx).
const Frame: React.FC = () => {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const inMenu = [...(menu.current?.querySelectorAll<HTMLElement>('a, button') ?? [])];
    const links = button.current ? [button.current, ...inMenu] : inMenu;
    inMenu[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); button.current?.focus(); }
      if (e.key === 'Tab' && links.length) {
        const first = links[0], last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="frame">
      <a className="frame__name roll" href="#top" aria-label={`${site.name}, back to top`} onClick={() => setOpen(false)}>
        <Roll text="Fred D." />
      </a>
      <nav className="frame__nav" aria-label="Site">
        <ul className="frame__links">
          {nav.map((n) => (
            <li key={n.id}>
              <a className="roll" href={`#${n.id}`}><Roll text={n.label} /></a>
            </li>
          ))}
        </ul>
        <a className="btn btn--lamp" href={site.booking} target="_blank" rel="noopener noreferrer" data-fill>
          <span className="btn__fill" aria-hidden="true"></span>Book a call
        </a>
      </nav>
      <button ref={button} className="frame__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
        <span className="roll"><Roll text={open ? 'Close' : 'Menu'} /></span>
      </button>
      <nav ref={menu} id="menu" className="menu" aria-label="Site" hidden={!open}>
        <ul className="menu__links">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
            </li>
          ))}
          <li>
            <a href={site.booking} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Book a call</a>
          </li>
        </ul>
        <p className="menu__foot">{site.email}</p>
      </nav>
    </header>
  );
};

export default Frame;
