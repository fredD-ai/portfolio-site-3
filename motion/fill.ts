// The lamp: a primary button floods from the side the pointer came in, like a light switching on.
import { gsap } from 'gsap';
import { onPage, isTouch, prefersReducedMotion, ease } from '@/engine';

export const buttonFill = () => onPage(() => {
  if (isTouch() || prefersReducedMotion()) return; // CSS covers these
  const off: (() => void)[] = [];
  const wire = (btn: HTMLElement) => {
    const fill = btn.querySelector<HTMLElement>('.btn__fill');
    if (!fill || btn.dataset.filled) return;
    btn.dataset.filled = '1';
    const from = (e: PointerEvent) => { const r = btn.getBoundingClientRect(); return `${e.clientX - r.left}px ${e.clientY - r.top}px`; };
    let closed = true;
    const open = (at: string) => {
      if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
      closed = false;
      btn.classList.add('is-filled');
      gsap.to(fill, { clipPath: `circle(150% at ${at})`, duration: 0.55, ease: ease.soft, overwrite: true });
    };
    const close = (at: string) => {
      btn.classList.remove('is-filled');
      gsap.to(fill, { clipPath: `circle(0% at ${at})`, duration: 0.45, ease: ease.soft, overwrite: true, onComplete: () => { closed = true; } });
    };
    const enter = (e: PointerEvent) => open(from(e));
    const leave = (e: PointerEvent) => close(from(e));
    const focus = () => btn.matches(':focus-visible') && open('50% 50%');
    const blur = () => close('50% 50%');
    btn.addEventListener('pointerenter', enter); btn.addEventListener('pointerleave', leave);
    btn.addEventListener('focus', focus); btn.addEventListener('blur', blur);
    off.push(() => {
      btn.removeEventListener('pointerenter', enter); btn.removeEventListener('pointerleave', leave);
      btn.removeEventListener('focus', focus); btn.removeEventListener('blur', blur);
    });
  };
  document.querySelectorAll<HTMLElement>('[data-fill]').forEach(wire);
  // React may mount buttons later (the form's thank-you swap, the sheet): watch for them.
  const mo = new MutationObserver(() => document.querySelectorAll<HTMLElement>('[data-fill]').forEach(wire));
  mo.observe(document.body, { childList: true, subtree: true });
  return () => { mo.disconnect(); off.forEach((f) => f()); };
});
