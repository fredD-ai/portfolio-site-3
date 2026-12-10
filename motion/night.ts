// The night driver. One value, the hour (18 = 6 PM, 32 = 8 AM next day), read from where the
// visitor is on the page, fans out to: the clock hands and readouts, the sky shader, the log,
// and the header's paper flip. The idle input keeps the second hand sweeping and the moon leaning.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, setBackground, prefersReducedMotion, isMobile, ease } from '@/engine';
import { site } from '@/data/site';
import { idle } from './idle';

export const START = 18;

export function formatHour(h: number) {
  let m = Math.round(h * 60);
  const hh = Math.floor(m / 60) % 24;
  const mm = m % 60;
  const pm = hh >= 12;
  const h12 = hh % 12 || 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${pm ? 'PM' : 'AM'}`;
}

// Hours to add to the visitor's clock to get Manila's. UTC+8 minus the visitor's offset.
const manilaDiff = () => (site.manilaOffsetMinutes + new Date().getTimezoneOffset()) / 60;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime, uHour;
uniform vec2 uMouse, uResolution;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
// Sky stops by hour: dusk 18, night 20.5 to 28, dawn 30, blue hour 32+
void stops(float h, out vec3 top, out vec3 hor) {
  vec3 duskT = vec3(0.165, 0.122, 0.239), duskH = vec3(0.878, 0.478, 0.290);
  vec3 nightT = vec3(0.024, 0.035, 0.102), nightH = vec3(0.078, 0.102, 0.208);
  vec3 dawnT = vec3(0.294, 0.231, 0.431), dawnH = vec3(0.949, 0.651, 0.424);
  vec3 blueT = vec3(0.165, 0.184, 0.369), blueH = vec3(0.788, 0.529, 0.353);
  float a = smoothstep(18.0, 20.5, h);
  float b = smoothstep(28.0, 30.0, h);
  float c = smoothstep(30.0, 32.0, h);
  top = mix(mix(mix(duskT, nightT, a), dawnT, b), blueT, c);
  hor = mix(mix(mix(duskH, nightH, a), dawnH, b), blueH, c);
}
void main() {
  float ar = uResolution.x / uResolution.y;
  vec2 uv = vUv;
  vec3 top, hor;
  stops(uHour, top, hor);
  float horizonMix = pow(1.0 - smoothstep(0.0, 0.45, uv.y), 1.7);
  // thin drifting haze
  float haze = noise(vec2(uv.x * ar * 2.0 + uTime * 0.01, uv.y * 3.0)) * 0.06;
  vec3 col = mix(top, hor, clamp(horizonMix + haze * (1.0 - uv.y), 0.0, 1.0));

  // stars, only while it is dark
  float dark = smoothstep(19.0, 21.0, uHour) * (1.0 - smoothstep(28.5, 30.5, uHour));
  vec2 g = uv * vec2(ar, 1.0) * 70.0;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float star = step(0.962, hash(id));
  float tw = 0.55 + 0.45 * sin(uTime * (0.6 + hash(id + 1.7) * 1.4) + hash(id + 2.3) * 6.28);
  vec2 off = (vec2(hash(id + 4.1), hash(id + 5.3)) - 0.5) * 0.7;
  float sdot = smoothstep(0.07, 0.0, length(f - off));
  col += vec3(0.95, 0.93, 0.88) * star * sdot * tw * dark * (0.35 + 0.65 * uv.y);

  // the moon crosses the sky through the night; the pointer leans its glow a little
  float mt = clamp((uHour - 19.5) / 10.5, 0.0, 1.0);
  vec2 moon = vec2(mix(0.86, 0.14, mt), 0.52 + sin(mt * 3.14159) * 0.3) + (uMouse - 0.5) * vec2(0.04, 0.03);
  vec2 d = (uv - moon) * vec2(ar, 1.0);
  float md = length(d);
  float moonVis = smoothstep(18.6, 20.2, uHour) * (1.0 - smoothstep(29.6, 31.0, uHour));
  // on tall phone screens text runs edge to edge, so the moon is smaller and fainter there
  float portrait = 1.0 - smoothstep(0.8, 1.1, ar);
  float mr = mix(0.026, 0.017, portrait);
  col += vec3(0.98, 0.95, 0.88) * smoothstep(mr, mr * 0.77, md) * moonVis * mix(0.95, 0.4, portrait);
  col += vec3(0.70, 0.68, 0.90) * exp(-md * 8.0) * mix(0.30, 0.16, portrait) * moonVis;

  // ground: a soft dark band so the corner clock always sits on dark land
  col = mix(col, vec3(0.02, 0.025, 0.05), smoothstep(0.16, 0.02, uv.y) * 0.92);
  // grain
  col += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.028;
  gl_FragColor = vec4(col, 1.0);
}`;

const uniforms = { uHour: { value: START } };

type Key = { y: number; hour: number };
let keys: Key[] = [];
let current = START;
let lastText = '';
let hands: { hour?: SVGLineElement; minute?: SVGLineElement; second?: SVGLineElement } = {};
let stamps: { el: HTMLElement; hour: number }[] = [];
let readouts: HTMLElement[] = [];
let manilaOuts: HTMLElement[] = [];
let countEl: HTMLElement | null = null;
let total = 0;

function measure() {
  const vh = innerHeight;
  keys = [...document.querySelectorAll<HTMLElement>('[data-hour]')]
    .map((el) => {
      const anchor = el.querySelector<HTMLElement>('.chapter__stamp') ?? el;
      return { y: anchor.getBoundingClientRect().top + scrollY - vh * 0.5, hour: parseFloat(el.dataset.hour || '18') };
    })
    .sort((a, b) => a.y - b.y);
  // The page top is always the first hour (6:00 PM), however tall the hero is.
  if (keys.length) keys[0].y = 0;
}

function hourAt(y: number) {
  if (!keys.length) return START;
  if (y <= keys[0].y) return keys[0].hour;
  for (let i = 1; i < keys.length; i++) {
    if (y < keys[i].y) {
      const a = keys[i - 1], b = keys[i];
      return a.hour + ((b.hour - a.hour) * (y - a.y)) / (b.y - a.y);
    }
  }
  return keys[keys.length - 1].hour;
}

const rot = (el: SVGLineElement | undefined, deg: number) => el?.setAttribute('transform', `rotate(${deg.toFixed(2)} 100 100)`);

function apply(hour: number) {
  current = hour;
  uniforms.uHour.value = hour;
  rot(hands.hour, ((hour % 12) / 12) * 360);
  rot(hands.minute, (hour % 1) * 360);
  const text = formatHour(hour);
  if (text !== lastText) {
    lastText = text;
    readouts.forEach((el) => { el.textContent = text; });
    const m = formatHour(hour + manilaDiff());
    manilaOuts.forEach((el) => { el.textContent = m; });
    let done = 0;
    for (const s of stamps) {
      const ok = hour >= s.hour;
      s.el.classList.toggle('is-done', ok);
      if (ok && s.el.closest('.night__log')) done++;
    }
    if (countEl) countEl.textContent = String(Math.min(done, total));
  }
}

export function startNight() {
  setBackground(FRAG, uniforms); // null without GL: the static CSS sky takes over

  onScroll(({ y }) => apply(hourAt(y)));

  // The second hand is the idle state: it sweeps on the ticker whether or not anyone scrolls.
  if (!prefersReducedMotion()) gsap.ticker.add((t) => rot(hands.second, (t * 6) % 360));

  onPage(() => {
    const dial = document.querySelector<SVGSVGElement>('#clock .dial');
    hands = {
      hour: dial?.querySelector('[data-hand="hour"]') ?? undefined,
      minute: dial?.querySelector('[data-hand="minute"]') ?? undefined,
      second: dial?.querySelector('[data-hand="second"]') ?? undefined,
    };
    readouts = [...document.querySelectorAll<HTMLElement>('[data-hero-time], [data-dock-time]')];
    manilaOuts = [...document.querySelectorAll<HTMLElement>('[data-hero-manila], [data-dock-manila]')];
    stamps = [...document.querySelectorAll<HTMLElement>('[data-stamp]')].map((el) => ({ el, hour: parseFloat(el.dataset.stamp || '0') }));
    countEl = document.querySelector('[data-log-count]');
    total = document.querySelectorAll('.night__log [data-stamp]').length;
    lastText = '';
    measure();
    apply(hourAt(scrollY));
    const onRefresh = () => { measure(); apply(hourAt(scrollY)); };
    ScrollTrigger.addEventListener('refresh', onRefresh);
    addEventListener('resize', measure);

    dockClock();
    paperFlip();

    return () => {
      ScrollTrigger.removeEventListener('refresh', onRefresh);
      removeEventListener('resize', measure);
    };
  });
}

// The signature: the clock starts in the hero slot and docks into the bottom-left corner while
// the hero stage is still pinned. Reduced motion: the clock simply sits in the slot.
function dockClock() {
  const clock = document.getElementById('clock');
  const slot = document.querySelector<HTMLElement>('[data-clock-slot]');
  const dock = document.getElementById('clockdock');
  const hero = document.querySelector<HTMLElement>('.hero');
  const heroTime = document.querySelector<HTMLElement>('.hero__time');
  if (!clock || !slot || !hero || !dock) return;

  if (prefersReducedMotion()) {
    slot.appendChild(clock);
    clock.classList.add('is-static');
    dock.classList.add('is-docked');
    return;
  }

  // --edge and --gutter are clamp()/max() expressions, so read their used values from probes
  const probe = (cls: string) => { const el = document.createElement('div'); el.className = cls; document.body.appendChild(el); return el; };
  const edgeEl = probe('edge-probe'), gutterEl = probe('gutter-probe');
  const edge = () => edgeEl.getBoundingClientRect().width || 24;
  const gutter = () => gutterEl.getBoundingClientRect().width || 24;
  const dialPx = () => (isMobile() ? 48 : 64);
  const place = () => {
    const r = slot.getBoundingClientRect();
    gsap.set(clock, { width: r.width, height: r.width });
    return r;
  };
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: () => `+=${hero.offsetHeight - innerHeight}`,
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: (st) => {
        const done = st.progress > 0.96;
        dock.classList.toggle('is-docked', done);
        clock.classList.toggle('is-front', done);
      },
    },
  });
  tl.fromTo(clock,
    { x: () => place().left, y: () => place().top, scale: 1 },
    {
      x: () => edge(),
      y: () => innerHeight - gutter() - dialPx() - (isMobile() ? 16 : 0),
      scale: () => dialPx() / place().width,
      ease: 'none',
    }, 0)
    .fromTo(heroTime, { autoAlpha: 1 }, { autoAlpha: 0, ease: 'none', duration: 0.35 }, 0);
  // The slot measures the hero column, which the intro reveal does not move, so one measure is enough per refresh.
  ScrollTrigger.addEventListener('refresh', () => {
    const p = tl.scrollTrigger?.progress ?? 0;
    const r = place();
    gsap.set(clock, { x: gsap.utils.interpolate(r.left, edge(), p), y: gsap.utils.interpolate(r.top, innerHeight - gutter() - dialPx() - (isMobile() ? 16 : 0), p), scale: gsap.utils.interpolate(1, dialPx() / r.width, p) });
  });
}

// Over the paper finale the fixed UI flips to ink.
function paperFlip() {
  const morning = document.querySelector<HTMLElement>('[data-morning]');
  if (!morning) return;
  ScrollTrigger.create({
    trigger: morning,
    start: 'top 56px',
    end: 'bottom top',
    toggleClass: { targets: document.documentElement, className: 'is-paper' },
  });
  ScrollTrigger.create({
    trigger: morning,
    start: () => `top ${innerHeight - 40}px`,
    end: 'bottom top',
    toggleClass: { targets: document.documentElement, className: 'is-paper-low' },
  });
}

export const currentHour = () => current;
export { ease };
