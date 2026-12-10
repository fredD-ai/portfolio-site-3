import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { about, reviews } from '../data/site';

// three.js is heavy, so the badge loads only when the section is about to come into view
const Lanyard = lazy(() => import('./Lanyard'));

const About: React.FC = () => {
  const wrap = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!wrap.current) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // the static portrait stays
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '120% 0px' });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="about" id="about" data-hour="32.75" aria-labelledby="about-h">
      <div ref={wrap} className="about__badge" data-reveal="fade">
        <img className={`about__portrait${near ? ' is-replaced' : ''}`} src="/images/fred.webp" alt="Fred, automation specialist, in a black shirt" width={720} height={720} loading="lazy" decoding="async" />
        <span className="sr-only">{about.badgeAlt}</span>
        {near && (
          <Suspense fallback={null}>
            <Lanyard className="about__lanyard" />
          </Suspense>
        )}
      </div>
      <div className="about__body">
        <h2 id="about-h" className="h2" data-split="lines">{about.heading}</h2>
        {about.bio.map((b, i) => (
          <p key={i} className="about__bio" data-reveal="fade" data-delay={String(i * 0.08)}>{b}</p>
        ))}
        <dl className="how">
          {about.how.map((h) => (
            <div key={h.title} data-reveal="up">
              <dt>{h.title}</dt>
              <dd>{h.text}</dd>
            </div>
          ))}
        </dl>
        <p className="about__toolslabel" data-reveal="fade">{about.toolsLabel}</p>
        <ul className="tags" data-reveal="fade" aria-label="Tools">
          {about.tools.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <div className="reviews">
        <h3 className="reviews__h" data-reveal="fade">{reviews.heading}</h3>
        {reviews.items.map((r) => (
          <figure key={r.name} className="quote" data-reveal="up">
            <blockquote>{r.text}</blockquote>
            <figcaption><b>{r.name}</b> {r.role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default About;
