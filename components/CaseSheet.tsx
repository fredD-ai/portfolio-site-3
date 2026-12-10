import React, { useEffect, useRef } from 'react';
import { work, type Project } from '../data/site';

type Active = { project: Project; from: HTMLElement | null } | null;
type Props = { active: Active; onClose: () => void; onOpen: (p: Project, from: HTMLElement | null) => void };

// The case sheet: a night report that slides up over the page (the site's one "inner page").
// Focus is trapped inside, Escape closes, focus returns to the row that opened it.
const CaseSheet: React.FC<Props> = ({ active, onClose, onOpen }) => {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const shown = useRef<Project | null>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  if (active) shown.current = active.project; // keep the last project while closing
  const p = active?.project ?? shown.current;

  useEffect(() => {
    let alive = true;
    import('../motion/sheet').then(({ openSheet, closeSheet }) => {
      if (!alive || !root.current || !panel.current || !scrim.current) return;
      if (active) {
        returnTo.current = active.from;
        openSheet(root.current, panel.current, scrim.current, () => closeBtn.current?.focus());
      } else if (shown.current) {
        closeSheet(root.current, panel.current, scrim.current, () => returnTo.current?.focus());
      }
    });
    return () => { alive = false; };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, onClose]);

  const idx = p ? work.projects.findIndex((x) => x.slug === p.slug) : -1;
  const next = idx > -1 ? work.projects[(idx + 1) % work.projects.length] : null;

  return (
    <div ref={root} className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" hidden={!active && !shown.current} data-open={active ? '' : undefined}>
      <div ref={scrim} className="sheet__scrim" onClick={onClose}></div>
      <div ref={panel} className="sheet__panel" data-lenis-prevent>
        {p && (
          <div className="sheet__inner">
            <div className="sheet__bar">
              <span className="sheet__kicker">Night report</span>
              <button ref={closeBtn} type="button" className="sheet__close" onClick={onClose} aria-label="Close case study">
                <span className="roll"><span>Close</span><span aria-hidden="true">Close</span></span>
              </button>
            </div>
            <div
              className="sheet__cover cover cover--clouds"
              style={{
                ['--x1' as string]: `${((p.seed * 37) % 60) + 15}%`,
                ['--y1' as string]: `${((p.seed * 53) % 50) + 30}%`,
                ['--x2' as string]: `${((p.seed * 71) % 60) + 20}%`,
                ['--y2' as string]: `${((p.seed * 29) % 40) + 20}%`,
              }}
              aria-hidden="true"
            ></div>
            <p className="sheet__figure"><b>{p.figure}</b> {p.figureLabel}</p>
            <h2 id="sheet-title" className="sheet__title">{p.title}</h2>
            <p className="sheet__client">{p.client}</p>
            {p.role && (
              <p className="sheet__role"><b>My part</b> {p.role}</p>
            )}
            <dl className="sheet__grid">
              <div><dt>The problem</dt><dd>{p.problem}</dd></div>
              <div><dt>What I built</dt><dd>{p.built}</dd></div>
              <div><dt>The result</dt><dd>{p.result}</dd></div>
            </dl>
            <div className="sheet__night">
              <p className="sheet__night-h">A typical night</p>
              <ol className="log sheet__log">
                {p.night.map((l, i) => (
                  <li key={i} className="is-done">
                    <span className="log__time">{l.time}</span>
                    <span className="log__text">{l.text}</span>
                    <span className="log__check" aria-hidden="true">✓</span>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="tags" aria-label="Tools">
              {p.tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {next && next.slug !== p.slug && (
              <button type="button" className="sheet__next" onClick={() => onOpen(next, returnTo.current)}>
                <span className="sheet__next-label">Next</span>
                <span className="sheet__next-title">{next.title} <span className="row__arrow" aria-hidden="true">→</span></span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CaseSheet;
