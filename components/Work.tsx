import React from 'react';
import { glPalette, site, work, type Project } from '../data/site';

type Props = { onOpen: (p: Project, from: HTMLElement | null) => void };

// Index list. Each row opens the case sheet (CaseSheet.tsx). The cover is a generated night
// field drawn on the shared WebGL canvas (honest generative art, not a fake screenshot).
const Work: React.FC<Props> = ({ onOpen }) => (
  <section className="work" id="work" data-hour="32.25" aria-labelledby="work-h">
    <div className="work__head">
      <div>
        <h2 id="work-h" className="h2" data-split="lines">{work.heading}</h2>
        <p className="work__sub" data-reveal="fade">{work.sub}</p>
      </div>
      <a className="link" href={site.notion} target="_blank" rel="noopener noreferrer">{work.more}</a>
    </div>
    <ol className="index">
      {work.projects.map((p, i) => (
        <li key={p.slug}>
          <button
            type="button"
            className="row"
            aria-haspopup="dialog"
            onClick={(e) => onOpen(p, e.currentTarget)}
            onPointerEnter={(e) => e.currentTarget.querySelector('[data-gl]')?.dispatchEvent(new PointerEvent('pointerenter'))}
            onPointerLeave={(e) => e.currentTarget.querySelector('[data-gl]')?.dispatchEvent(new PointerEvent('pointerleave'))}
          >
            <span className="row__figure roll">
              <span>{p.figure}</span>
              <span aria-hidden="true">{p.figure}</span>
            </span>
            <span className="row__body">
              <span className="row__title">{p.title}</span>
              <span className="row__client">{p.client}</span>
            </span>
            <figure className="row__cover" data-gl="procedural" data-seed={p.seed} data-colors={glPalette.join(',')} data-delay={String(i * 0.12)}>
              <div className="gl-fallback" role="img" aria-label={`Generated night cover for ${p.title}`}></div>
            </figure>
            <span className="row__arrow" aria-hidden="true">→</span>
          </button>
        </li>
      ))}
    </ol>
  </section>
);

export default Work;
