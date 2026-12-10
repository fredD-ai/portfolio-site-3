import React from 'react';
import { hero, site } from '../data/site';

const Hero: React.FC = () => (
  <section className="hero" id="top" data-hour="18">
    <div className="hero__stage">
      <div className="hero__copy">
        <h1 className="hero__h1" data-split="lines" data-intro>
          {hero.headline}
        </h1>
        <p className="hero__sub">
          {hero.sub}
        </p>
        <div className="hero__actions" data-reveal="fade" data-intro data-delay="0.7">
          <a className="btn btn--lamp btn--big" href="#task" data-fill>
            <span className="btn__fill" aria-hidden="true"></span>
            {hero.primary}
          </a>
          <a className="btn btn--ghost btn--big" href={site.booking} target="_blank" rel="noopener noreferrer" data-fill>
            <span className="btn__fill" aria-hidden="true"></span>
            {hero.secondary}
          </a>
        </div>
      </div>
      <div className="hero__clock">
        <div className="hero__clockslot" data-clock-slot></div>
        <p className="hero__time" data-reveal="fade" data-intro data-delay="0.3">
          <span className="hero__time-row"><b data-hero-time>6:00 PM</b> <span>{hero.yourTime}</span></span>
          <span className="hero__time-row hero__time-row--manila"><b data-hero-manila>6:00 PM</b> <span>{hero.manila}</span></span>
        </p>
      </div>
      <p className="hero__scroll" data-reveal="fade" data-intro data-delay="1.1">
        <span>Scroll through the night</span>
      </p>
    </div>
  </section>
);

export default Hero;
