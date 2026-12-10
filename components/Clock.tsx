import React from 'react';

const ticks = Array.from({ length: 60 }, (_, i) => i);

// The clock: one fixed element. It starts in the hero's clock slot and docks into the bottom-left
// corner on the first scroll (motion/night.ts). The hands are turned by the night driver.
const Clock: React.FC = () => (
  <>
    <div id="clock" className="clock" aria-hidden="true">
      <svg className="dial" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="98" className="dial__face" />
        <g className="dial__ticks">
          {ticks.map((i) => (
            <line
              key={i}
              x1="100"
              y1={i % 5 === 0 ? 8 : 12}
              x2="100"
              y2={i % 5 === 0 ? 20 : 15}
              transform={`rotate(${i * 6} 100 100)`}
              className={i % 5 === 0 ? 'dial__tick dial__tick--major' : 'dial__tick'}
            />
          ))}
        </g>
        <line className="dial__hour" data-hand="hour" x1="100" y1="100" x2="100" y2="52" />
        <line className="dial__minute" data-hand="minute" x1="100" y1="100" x2="100" y2="30" />
        <line className="dial__second" data-hand="second" x1="100" y1="112" x2="100" y2="24" />
        <circle cx="100" cy="100" r="4.5" className="dial__pin" />
      </svg>
    </div>
    <div id="clockdock" className="clockdock" aria-live="off">
      <span className="clockdock__time" data-dock-time>6:00 PM</span>
      <span className="clockdock__manila"><span data-dock-manila>6:00 PM</span> in Manila</span>
    </div>
  </>
);

export default Clock;
