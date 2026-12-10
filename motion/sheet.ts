// The case sheet slides up like a night report being handed over; the page dims under it.
import { gsap } from 'gsap';
import { ease, prefersReducedMotion, startScroll, stopScroll } from '@/engine';

const d = () => (prefersReducedMotion() ? 0.01 : 0.9);

export function openSheet(root: HTMLElement, panel: HTMLElement, scrim: HTMLElement, done: () => void) {
  root.hidden = false;
  stopScroll();
  document.documentElement.classList.add('sheet-open');
  panel.scrollTop = 0;
  gsap.timeline({ onComplete: done })
    .set(root, { visibility: 'visible' })
    .fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: d() * 0.6, ease: ease.soft }, 0)
    .fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: d(), ease: ease.inOut, overwrite: true }, 0);
}

export function closeSheet(root: HTMLElement, panel: HTMLElement, scrim: HTMLElement, done: () => void) {
  gsap.timeline({
    onComplete: () => {
      root.hidden = true;
      gsap.set(root, { visibility: 'hidden' });
      document.documentElement.classList.remove('sheet-open');
      startScroll();
      done();
    },
  })
    .to(panel, { yPercent: 100, duration: d() * 0.8, ease: ease.inOut, overwrite: true }, 0)
    .to(scrim, { autoAlpha: 0, duration: d() * 0.6, ease: ease.soft }, 0.1);
}
