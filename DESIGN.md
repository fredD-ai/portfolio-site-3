# fredimate.com, design notes

## Brief
- Subject: Fred D., automation specialist in the Philippines. Builds and runs automation (lead capture, booking, calendar sync, follow-up texts, AI assistants, monitoring) in n8n, Make, GoHighLevel and custom code (Supabase, Next.js). Runs the automation platform behind a marketing agency with 40+ client accounts.
- Audience: owners of service businesses and agencies (not developers). English.
- Job of the site: get one task described in the form ("Give me one task"), or a call booked (Calendly).
- Assets: portrait `public/images/fred.webp`, two real MSP CAMP testimonials, three real (anonymised) case studies, the 3D ID badge component Fred already built (`components/Lanyard.tsx`).
- Constraints: existing Vite + React 19 project; build on branch `refresh-2026-10`; preview only, nothing to the live site until Fred says so. One page plus a designed 404. Form has no backend yet (placeholder endpoint, mailto fallback).
- Reference Fred liked: Elron Naranja's portfolio reel (orange theme, a 3D scene per section, a time-worth calculator, a hanging badge, a "Tell me one task" form). Take the structure and the confidence, not the orange.

## Concepts considered
| | A. The night shift (place + material) | B. One push (process) | C. The handoff (name) |
|---|---|---|---|
| Idea | Fred works on the other side of the world. The page is one night: you scroll from 6 PM to 8 AM and watch the work get done while you sleep | The hero is one lever; pressing it starts a chain reaction that runs through every section | Every section shows the moment work crosses from Fred's hands to a system |
| Anchor | Manila is 13 to 16 hours ahead of US clients; his systems and his working day literally run during their night | "set it once" | fredimate = Fred + automate |
| Signature | a clock that docks from the hero into the corner and ticks through the whole page; the sky follows it | a marble travelling the page on scroll | split-screen hand/machine |
| O / F / Fe / P | 4 / 5 / 4 / 3 | 4 / 4 / 3 / 4 | 3 / 3 / 4 / 4 |

Picked A: the only one anchored in a real fact about Fred, and it produces every decision (clock, sky, timestamps, the log, "Give me one task to run tonight", "Good morning" footer, a 3 AM 404).

## Concept card
```
Idea:        While you sleep, Fred's automations work. The page is one night, 6 PM to 8 AM, and scrolling moves the clock.
Metaphor:    the night shift, an overnight log
Signature:   the clock: giant in the hero, it docks into the top-right corner on the first scroll and keeps ticking through the whole page; a fullscreen WebGL sky (dusk, night, dawn) follows the same hour
Emotion:     calm. It's handled.
Motion verb: tick. Things advance in precise steps and settle: lines print one at a time, labels roll like a split-flap board, the clock hands step.
Screenshot:  the hero: "I build automations that run while you sleep." next to a big dial reading 6:00 PM, dusk sky behind.
```

## Driver
One value: the hour of the night (18.0 to 32.0, i.e. 6 PM to 8 AM next day). Sections carry `data-hour="21.25"`; the driver interpolates scrollY between section tops to get a continuous hour. It feeds: the clock dial and readout, the Manila readout (real timezone offset of the visitor to Asia/Manila), the sky shader (`uHour`), the log lines (printed when their stamp is passed), and `html.is-morning` for the paper finale. Idle: the second hand sweeps on the ticker, stars twinkle with `uTime`, the moon glow leans with the pointer.

## Art direction
Palette (named from the world):
- `--c-bg` night #0a0d18
- `--c-fg` lamplight paper #f3efe6
- `--c-muted` #a6abbd (AA on night)
- `--c-line` rgb(243 239 230 / 0.14)
- `--c-accent` sodium lamp #ffb547 (clock hands, live dot, checks, the lamp fill on buttons)
- `--c-paper` #f4efe6 with `--c-paper-ink` #141729 for the morning finale (form + footer)
- `--c-curtain` #10142a (case sheet)
- Sky stops: dusk #2a1f3d / #e07a4a, night #06091a / #141a35, dawn #4b3b6e / #f2a66c / #f8dab2

Type: Cabinet Grotesk 800 (display: headlines, the hour stamps; "pinched" joins give it character, numerals cap-height). Switzer 400/500/600 (text, UI, clock readouts with `tabular-nums`). Both ITF via Fontshare, self-hosted woff2, latin only.
Scale: mega clamp(3.4rem, 1rem + 9vw, 10rem) for the hour stamps and hero; xl clamp(2.4rem, 1.2rem + 4.6vw, 5.6rem); l clamp(1.6rem, 1.2rem + 1.8vw, 2.75rem); body 17 to 18 px, leading 1.5. Display tracking -0.035em, leading 0.92.

Grid: 12 columns, fluid gutter; text hangs from column 1, column 6 and column 8. Section rhythm: hero full viewport (190svh sticky stage), night log airy (each chapter 80svh), work normal, calculator normal, about airy, form full-bleed paper, footer tight.
Shape: `--radius` 4px on surfaces and inputs; buttons and tags are pills (the one exception, written here).
Motion: eases `expo.out` entrances, `expo.inOut` for the sheet, `power3.out` hovers, `steps()` for the clock digits. Durations: lines 1.1 s stagger 0.07, sheet 0.9 s, hovers 0.35 s.
Hover treatments (one per role): CTAs = lamp fill (amber floods from the pointer's side, label turns ink); nav + button labels = split-flap roll; project rows = stamp roll + cursor cover preview (touch: inline cover); inline links = underline that rises; utility links = color only.
Idle: second hand sweep, star twinkle, moon glow on pointer. Paused off screen, off under reduced motion.

## Composition plan
```
HERO (sticky stage 190svh)             NIGHT LOG (sticky narrative)
+----------------------------------+   +----------------------------------+
| Fred D.          Work About Book |   | 7:14 PM   (giant stamp)          |
|                                  |   | A lead fills your form.          |
| I build          [ dial 6:00 PM ]|   | The text goes out in 9 seconds.  |
| automations      Your time       |   |                                  |
| that run         Manila 7:00 AM  |   | log (sticky, left col 1 to 4):   |
| while you sleep.                 |   |  7:14 PM  lead received     done |
| [Give me one task] Book a call   |   |  7:14 PM  text sent         done |
|                       scroll v   |   |  ...                             |
+----------------------------------+   +----------------------------------+

WORK (index list)                      HOURS BACK (asymmetric pair)
+----------------------------------+   +----------------------------------+
| Built on nights like these       |   | How many hours   | 1,229 hours   |
| 01 Moved an agency off GHL   40+ |   | is this?         | a year        |
| 02 Two-way calendar sync   2-way |   | [sliders x4]     | = 154 nights  |
| 03 Health monitoring        24/7 |   |                  | ≈ $18,435     |
| row opens a case sheet (slides up)   |                  | (formula shown)|
+----------------------------------+   +----------------------------------+

BEHIND THE WORK (badge + statement)    GIVE ME ONE TASK (paper, morning)
+----------------------------------+   +----------------------------------+
| [3D badge]  | Hi, I'm Fred.      |   | 8:00 AM  Good morning.           |
|             | bio, how I work    |   | Give me one task.                |
|             | tools list         |   | [name] [email] [the task]        |
|             | two quotes         |   | [Send me the plan]  or book a call|
+----------------------------------+   +----------------------------------+
FOOTER: It's 7:14 AM in Manila. email, Calendly, LinkedIn, Notion, colophon.
```
404: "3:00 AM. Nothing at this address. The automations are still running." + home link, night palette.

## Genericness test
A generic model would land on: a centered hero over a gradient, three service cards, Inter, a purple glow, a stats bar. Changed: the hero is a sentence beside a working clock; services are a timestamped night (no cards); numerals and stamps are the display element; palette is night + sodium amber, not purple; no stats bar (only numbers that are true live inside the case studies); the finale flips to paper like morning light.

## Decisions written down
- Dark single theme. The old light/dark toggle is gone (the night is the theme).
- Numbers: 40+ client accounts (true), the calculator is the visitor's own input with the formula shown. No invented metrics.
- The night log is labelled as an example night, not a promise.
- Badge: kept (Fred built it, and it is real 3D), lazy-loaded only when the About section approaches.
- Form: `FORM_ENDPOINT` placeholder in `data/site.ts`; empty = mailto fallback with a thank-you state. Fred must paste a Formspree/Web3Forms endpoint.
- LinkedIn URL is a placeholder (Fred to supply).

## QA decisions (pass 1 to 3, 2026-12-11)
- Removed the horizon "town lights" band from the sky shader (the "remove one accessory" cut). It read as pixel noise and sat under the corner clock text.
- The night log lines exist twice in the HTML: the desktop sticky log and the inline list under each phone chapter. Only one is ever displayed, so the audit's "sentence repeated" warnings for those lines are accepted.
- The docked clock is a dark chip on desktop and a dial only on phones, so it covers as little as possible. It leaves at the paper finale, where the footer shows the real Manila time instead.
- Under reduced motion the clock stays in the hero and there is no corner chip.
- The hero sub line is not part of the intro reveal: it is the largest text on the first screen and paints under the loader, which keeps phone LCP near 1 s.
- Desktop FPS in the headless pass is measured on a software GPU (about 11 fps); the throttled phone pass holds about 60 fps. Real desktop hardware has not been measured.
- The 404 page keeps a still sky (no idle motion) on purpose: it is a dead end, not the story.

## Polish pass (2026-12-11, after "can you improve it")
- Case sheets: a "My part" line where others built part of the system (the agency dashboard's core is the founder's; Fred built the move and runs it), and "A typical night" log per project so the work ties back to the clock.
- Hero: pin shortened (150svh desktop, 130svh phone). The clock flies behind the copy and only comes to the front once docked.
- Wide screens: the frame and the clock chip align to the content column (--edge) instead of the window edge.
- Phones: balanced headline wraps, shorter chapters, a smaller and fainter moon so it never sits bright behind body text.
- Loading: phones have no loader; the hero (headline is the LCP) is on the first paint, measured 1.27 s on a throttled phone (was a 6 to 7 s loader wait). Desktop keeps the 6 PM loader, counted from navigation, with a CSS safety net that wipes it and shows all text at 2.2 s if the motion code is late.
