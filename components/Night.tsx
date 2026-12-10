import React from 'react';
import { night } from '../data/site';

export function formatHour(h: number) {
  let m = Math.round(h * 60);
  const hh = Math.floor(m / 60) % 24;
  const mm = m % 60;
  const pm = hh >= 12;
  const h12 = hh % 12 || 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${pm ? 'PM' : 'AM'}`;
}

const lines = night.chapters.flatMap((c) => c.lines);

// Sticky narrative: the log (left) prints a line each time the clock passes its stamp; the
// chapters (right) are the services, told as one example night.
const Night: React.FC = () => (
  <section className="night" id="night" aria-labelledby="night-h">
    <div className="night__head">
      <h2 id="night-h" className="h2" data-split="lines">{night.heading}</h2>
      <p className="night__note" data-reveal="fade">{night.note}</p>
    </div>

    <aside className="night__log" aria-label="Tonight's log">
      <p className="log__title">Tonight</p>
      <ol className="log">
        {lines.map((l) => (
          <li key={`${l.hour}-${l.text}`} data-stamp={l.hour}>
            <span className="log__time">{formatHour(l.hour)}</span>
            <span className="log__text">{l.text}</span>
            <span className="log__check" aria-hidden="true">✓</span>
          </li>
        ))}
      </ol>
      <p className="log__count">
        <b data-log-count>0</b> of {lines.length} done. You did none of them.
      </p>
    </aside>

    <div className="night__chapters">
      {night.chapters.map((c) => (
        <article className="chapter" key={c.hour} data-hour={c.hour}>
          <p className="chapter__stamp">
            <time data-split="chars">{formatHour(c.hour)}</time>
          </p>
          <h3 className="chapter__title" data-split="lines">{c.title}</h3>
          <p className="chapter__text" data-reveal="fade">{c.text}</p>
          <p className="chapter__service" data-reveal="fade" data-delay="0.1">{c.service}</p>
          <ul className="chapter__lines" aria-label="What ran">
            {c.lines.map((l) => (
              <li key={l.text} data-stamp={l.hour}>
                <span className="log__time">{formatHour(l.hour)}</span>
                <span className="log__text">{l.text}</span>
                <span className="log__check" aria-hidden="true">✓</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
      <article className="chapter chapter--morning" data-hour={night.morning.hour}>
        <p className="chapter__stamp">
          <time data-split="chars">{formatHour(night.morning.hour)}</time>
        </p>
        <h3 className="chapter__title" data-split="lines">{night.morning.title}</h3>
        <p className="chapter__text" data-reveal="fade">{night.morning.text}</p>
      </article>
    </div>
  </section>
);

export default Night;
