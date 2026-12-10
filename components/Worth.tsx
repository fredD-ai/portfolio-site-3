import React, { useState } from 'react';
import { worth } from '../data/site';

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

// The visitor's own numbers; the formula is printed under the result. No invented metrics.
const Worth: React.FC = () => {
  const s = worth.sliders;
  const [people, setPeople] = useState(s.people.value);
  const [hours, setHours] = useState(s.hours.value);
  const [cost, setCost] = useState(s.cost.value);
  const [share, setShare] = useState(s.share.value);

  const freed = people * hours * 52 * (share / 100);
  const nights = freed / 8;
  const value = freed * cost;

  const Slider = ({ id, def, value, set }: { id: string; def: typeof s.people & { prefix?: string; suffix?: string }; value: number; set: (n: number) => void }) => (
    <div className="slider">
      <label htmlFor={id}>
        <span>{def.label}</span>
        <output htmlFor={id}>{def.prefix ?? ''}{value}{def.suffix ?? ''}</output>
      </label>
      <input
        id={id}
        type="range"
        min={def.min}
        max={def.max}
        step={def.step}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        style={{ ['--p' as string]: `${((value - def.min) / (def.max - def.min)) * 100}%` }}
      />
    </div>
  );

  return (
    <section className="worth" id="worth" data-hour="32.5" aria-labelledby="worth-h">
      <div className="worth__head">
        <h2 id="worth-h" className="h2" data-split="lines">{worth.heading}</h2>
        <p className="worth__sub" data-reveal="fade">{worth.sub}</p>
      </div>
      <form className="worth__form" onSubmit={(e) => e.preventDefault()} data-reveal="fade">
        <Slider id="w-people" def={s.people} value={people} set={setPeople} />
        <Slider id="w-hours" def={s.hours} value={hours} set={setHours} />
        <Slider id="w-cost" def={s.cost} value={cost} set={setCost} />
        <Slider id="w-share" def={s.share} value={share} set={setShare} />
      </form>
      <div className="worth__out" data-reveal="up" data-delay="0.1" aria-live="polite">
        <p className="worth__big"><b>{fmt(freed)}</b> <span>{worth.outHours}</span></p>
        <p className="worth__mid"><b>{fmt(nights)}</b> <span>{worth.outNights}</span></p>
        <p className="worth__mid"><b>${fmt(value)}</b> <span>{worth.outValue}</span></p>
        <p className="worth__note">{worth.note}</p>
      </div>
    </section>
  );
};

export default Worth;
