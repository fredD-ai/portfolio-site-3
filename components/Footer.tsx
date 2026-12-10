import React, { useEffect, useState } from 'react';
import { footer, site } from '../data/site';

// The morning: a paper finale with the real Manila time (the one clock on the site that is real).
const Footer: React.FC = () => {
  const [manila, setManila] = useState('');
  useEffect(() => {
    const tick = () => setManila(new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Manila' }).format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer" data-hour="33.3">
      <p className="footer__big" data-split="lines">{footer.big}</p>
      <p className="footer__manila">{manila ? footer.manila(manila) : 'Morning in Manila.'}</p>
      <ul className="footer__links">
        {footer.links.map((l) => (
          <li key={l.label}>
            <a className="roll" href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
              <span>{l.label}</span><span aria-hidden="true">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="footer__small">
        <p>{footer.small} &copy; 2026. <a className="link" href={site.url}>fredimate.com</a></p>
        <p>{footer.colophon}</p>
      </div>
    </footer>
  );
};

export default Footer;
