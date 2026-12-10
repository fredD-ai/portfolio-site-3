// Global motion setup, registered once before boot(): the loader look, the night driver, the
// idle input, the lamp fill, in-page anchors and the frame that steps aside.
import { gsap } from 'gsap';
import { boot, onScroll, onPage, setLoaderFormat, setLoaderExit, scrollToTarget, ease, prefersReducedMotion } from '@/engine';
import { startIdle } from './idle';
import { startNight, formatHour } from './night';
import { buttonFill } from './fill';

function setup() {
  // The loader counts the hour in: 5:00 PM → 6:00 PM, in the clock's own figures.
  setLoaderFormat((p) => formatHour(17 + p / 100));
  setLoaderExit((root) => gsap.timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -120, duration: 0.35, ease: ease.inOut, stagger: 0.03 })
    .to(root.querySelector('[data-loader-bar]'), { scaleX: 0, transformOrigin: 'right', duration: 0.3, ease: ease.inOut }, '<')
    .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: ease.inOut }, '-=0.15'));

  startIdle();
  startNight();
  buttonFill();

  // In-page anchors go through the one scroll clock, with room for the frame.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!.slice(1);
    const target = id === 'top' ? 0 : document.getElementById(id);
    if (target === null) return;
    e.preventDefault();
    scrollToTarget(target, id === 'top' || prefersReducedMotion() ? 0 : -16);
    if (id !== 'top') history.replaceState(null, '', `#${id}`);
  });

  // The frame steps aside while scrolling down and returns on the way up.
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 160 && y > last);
    document.documentElement.classList.toggle('is-scrolled', y > 40);
    last = y;
  });

  // Arrow nudges on project rows are CSS; the stamp roll is CSS. Nothing else to register.
  onPage(() => undefined);
}

export function start() {
  boot(setup);
}
