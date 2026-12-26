/** Scoped under `.nh` — velvet red + gold Song Hỷ skin via `--el-*`. */
export const NHUNG_HY_CSS = `
.nh {
  --nh-col: 480px;
  --nh-line: color-mix(in srgb, var(--el-gold) 55%, transparent);
  --nh-paper: color-mix(in srgb, var(--el-bg) 76%, #ffe6c6);
  --nh-champagne: color-mix(in srgb, var(--el-gold) 55%, #fff7e3);
  min-height: 100vh;
  color: var(--el-on-accent);
  font-family: var(--el-font-body);
  background:
    radial-gradient(ellipse at 50% 0%, var(--el-velvet), transparent 80%) fixed,
    color-mix(in srgb, var(--el-velvet) 56%, #1c0408);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.nh *, .nh *::before, .nh *::after { box-sizing: border-box; }
.nh img { display: block; max-width: 100%; }
:where(.nh) button { font: inherit; color: inherit; cursor: pointer; background: none; border: 0; padding: 0; }
:where(.nh) :is(p, h1, h2, h3, ul, ol, figure) { margin: 0; overflow-wrap: anywhere; }
:where(.nh) a { color: inherit; }
.nh :is(button, a):focus-visible { outline: 2px solid var(--el-gold); outline-offset: 3px; }

.nh-velvet {
  background-color: var(--el-velvet);
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cg fill='none' stroke='%23D9AD55' stroke-opacity='.18'%3E%3Cpath d='M20 0v40M0 20h40'/%3E%3Crect x='10' y='10' width='20' height='20'/%3E%3Ccircle cx='20' cy='20' r='4'/%3E%3C/g%3E%3C/svg%3E"),
    radial-gradient(at 50% 30%, color-mix(in srgb, var(--el-velvet) 65%, transparent), color-mix(in srgb, var(--el-velvet) 65%, #28030a)),
    var(--nh-velvet-img);
  background-size: 40px 40px, auto, cover;
  background-position: 0 0, 0 0, 50% 50%;
  background-repeat: repeat, no-repeat, no-repeat;
}

.nh-column {
  position: relative;
  max-width: var(--nh-col);
  margin: 0 auto;
  min-height: 100vh;
  overflow: clip;
  background-color: color-mix(in srgb, var(--el-velvet) 65%, #28030a);
  box-shadow: 0 0 80px rgba(40, 0, 10, 0.45);
}
.nh-column > * { position: relative; z-index: 1; }

.nh-hy {
  font-family: "Noto Serif SC", "Songti SC", serif;
  font-weight: 900;
  line-height: 1;
  color: var(--el-gold);
  text-shadow: 0 2px 12px rgba(0,0,0,0.35);
  letter-spacing: 0;
}

/* ---------- Gate / envelope ---------- */
.nh-gate {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: 16px;
}
.nh-gate::before {
  content: "";
  position: fixed;
  inset: 12px;
  border: 1px solid var(--nh-line);
  outline: 1px solid color-mix(in srgb, var(--el-gold) 25%, transparent);
  outline-offset: 5px;
  pointer-events: none;
}
.nh-gate__panel {
  width: min(100%, 380px);
  margin: auto;
  padding: 28px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: var(--el-on-accent);
  position: relative;
}
.nh-gate__cloud {
  position: absolute;
  width: 96px;
  opacity: 0.9;
  pointer-events: none;
  z-index: 0;
}
.nh-gate__cloud--l { left: -8px; top: 72px; transform: scaleX(-1); }
.nh-gate__cloud--r { right: -8px; top: 72px; }
.nh-gate__lanterns {
  position: absolute;
  inset: 0 10px auto;
  pointer-events: none;
  display: flex;
  justify-content: space-between;
  padding: 0 4px 4px;
  z-index: 1;
}
.nh-gate__lantern-img {
  width: 46px;
  height: auto;
  filter: drop-shadow(0 10px 16px rgba(0,0,0,0.35));
  animation: nh-sway 3.6s ease-in-out infinite alternate;
  transform-origin: top center;
}
.nh-gate__lantern-img--r { animation-delay: 0.55s; }
@keyframes nh-sway { from { transform: rotate(-5deg); } to { transform: rotate(5deg); } }

.nh-gate__hy { font-size: clamp(3.6rem, 10svh, 5.5rem); margin: 0 0 18px; position: relative; z-index: 1; }
.nh-gate__title {
  font-family: var(--el-font-sans);
  font-size: 11px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--nh-champagne);
  position: relative;
  z-index: 1;
}
.nh-gate__dear {
  margin-top: 16px;
  font-family: var(--el-font-script);
  font-size: clamp(1.7rem, 6.5vw, 2.2rem);
  color: #fff;
  position: relative;
  z-index: 1;
}
.nh-gate__envelope {
  margin: 26px auto 8px;
  width: min(80%, 34svh, 284px);
  position: relative;
  cursor: pointer;
  filter: drop-shadow(0 18px 28px rgba(0,0,0,0.45));
  z-index: 1;
}
.nh-gate__env-img { width: 100%; height: auto; display: block; }
.nh-gate__roses {
  position: absolute;
  left: -18%;
  bottom: -6%;
  width: 58%;
  pointer-events: none;
  filter: drop-shadow(0 8px 14px rgba(0,0,0,0.35));
}
.nh-gate__cta {
  margin-top: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 30px;
  border: 1px solid var(--el-gold);
  border-radius: 40px;
  color: var(--el-velvet);
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  font-size: 11px;
  background: var(--nh-champagne);
  box-shadow: 0 0 0 4px var(--el-velvet), 0 0 0 5px var(--nh-line);
  position: relative;
  z-index: 1;
}
.nh-gate__pair {
  margin-top: 18px;
  font: 400 clamp(2rem, 9vw, 2.65rem)/1.2 var(--el-font-script);
  position: relative;
  z-index: 1;
}
.nh-gate__pair span { display: block; font-size: 0.58em; color: var(--nh-champagne); }
.nh-gate__date { margin-top: 14px; letter-spacing: 0.24em; font: 500 13px var(--el-font-sans); }
.nh-gate.is-opening .nh-gate__cta { opacity: 0; transition: opacity 0.4s; }

/* ---------- Hero ---------- */
.nh-hero {
  padding: 36px 18px 40px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}
.nh-hero__cloud {
  position: absolute;
  width: 22%;
  top: 52px;
  opacity: 0.88;
  pointer-events: none;
}
.nh-hero__cloud--l { left: 6px; transform: scaleX(-1); }
.nh-hero__cloud--r { right: 6px; }
.nh-hero__hy { font-size: 3.2rem; margin: 0 0 20px; }
.nh-hero__names {
  margin: 18px 0 0;
  font-family: var(--el-font-script);
  font-size: clamp(2.7rem, 14vw, 4.1rem);
  line-height: 1.15;
  font-weight: 400;
  text-wrap: balance;
  color: #fff;
}
.nh-hero__amp { margin: 0 0.22em; color: var(--nh-champagne); font-size: 0.66em; }
.nh-hero__date {
  margin-top: 8px;
  font-family: var(--el-font-sans);
  letter-spacing: 0.28em;
  font-size: 13px;
  color: color-mix(in srgb, #fff 88%, var(--el-gold));
}
.nh-hero__stage {
  margin-top: 30px;
  width: min(84%, 320px);
  position: relative;
}
.nh-hero__plum {
  position: absolute;
  right: -26%;
  top: -4%;
  width: 52%;
  z-index: 2;
  opacity: 0.95;
  pointer-events: none;
  filter: drop-shadow(0 10px 18px rgba(0,0,0,0.25));
}
.nh-hero__roses {
  position: absolute;
  left: -22%;
  bottom: 6%;
  width: 46%;
  z-index: 4;
  pointer-events: none;
  filter: drop-shadow(0 10px 16px rgba(0,0,0,0.35));
}
.nh-hero__photo {
  background: var(--nh-paper);
  border-radius: 50% 50% 3px 3px / 38% 38% 3px 3px;
  outline: 1px solid var(--nh-champagne);
  outline-offset: 6px;
  padding: 8px 8px 14px;
  box-shadow: 0 18px 40px rgba(0,0,0,0.35);
  position: relative;
}
.nh-hero__photo img {
  width: 100%;
  border-radius: 50% 50% 0 0 / 39% 39% 0 0;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: 50% 30%;
}
.nh-hero__photo-cap {
  margin-top: 10px;
  text-align: center;
  color: var(--el-velvet);
  font: italic 600 1rem var(--el-font-display);
}
.nh-hero__films {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  min-height: 42px;
  color: var(--nh-champagne);
  text-decoration: none;
  text-transform: uppercase;
  font-size: 11px;
  letter-spacing: 0.18em;
}
.nh-hero__films span {
  display: grid; place-items: center;
  border: 1px solid var(--nh-line); border-radius: 50%;
  width: 30px; height: 30px; padding-left: 3px;
}

/* ---------- Sections ---------- */
.nh-section {
  padding: 48px 22px 20px;
  text-align: center;
  position: relative;
}
.nh-section--paper {
  margin: 16px 14px;
  padding: 36px 20px;
  background: var(--nh-paper);
  color: var(--el-ink);
  outline: 1px solid var(--nh-line);
  outline-offset: -8px;
  box-shadow: 0 16px 40px rgba(0,0,0,0.28);
  overflow: hidden;
}
.nh-decor-cloud {
  position: absolute;
  width: 16%;
  top: 14px;
  opacity: 0.55;
  pointer-events: none;
  filter: sepia(0.3);
}
.nh-decor-cloud--l { left: 8px; transform: scaleX(-1); }
.nh-decor-cloud--r { right: 8px; }
.nh-kicker {
  font-family: var(--el-font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--nh-champagne);
}
.nh-section--paper .nh-kicker { color: var(--el-accent); }
.nh-title {
  margin-top: 10px;
  font-family: var(--el-font-display);
  font-size: clamp(1.9rem, 8.5vw, 2.55rem);
  line-height: 1.15;
  font-weight: 600;
  color: #fff;
}
.nh-section--paper .nh-title { color: var(--el-ink); }
.nh-lead {
  margin-top: 12px;
  font-size: 14px;
  line-height: 1.7;
  color: color-mix(in srgb, #fff 78%, transparent);
}
.nh-section--paper .nh-lead { color: var(--el-muted); }

.nh-families {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 20px;
}
.nh-seal {
  padding: 18px 5px;
  border: 1px solid color-mix(in srgb, var(--el-accent) 35%, transparent);
  background:
    radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--el-accent) 8%, transparent), transparent 60%),
    #fff;
}
.nh-seal__label {
  font-size: 10px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--el-accent);
  margin-bottom: 12px;
}
.nh-seal__name {
  font-family: var(--el-font-display);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.55;
  color: var(--el-ink);
}
.nh-seal__addr {
  margin-top: 10px;
  font-size: 11px;
  color: var(--el-muted);
  line-height: 1.45;
}

.nh-couple { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 24px; }
.nh-person { display: flex; flex-direction: column; }
.nh-person__role {
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--el-accent);
}
.nh-person__name {
  margin-top: 6px;
  font-family: var(--el-font-display);
  font-size: clamp(1.2rem, 5vw, 1.48rem);
  line-height: 1.18;
  text-wrap: balance;
  color: var(--el-ink);
}
.nh-person__photo {
  order: -1;
  margin: 0 auto 18px;
  width: 100%;
  aspect-ratio: 3/4;
  border-radius: 50% 50% 0 0 / 39% 39% 0 0;
  overflow: hidden;
  border: 3px solid color-mix(in srgb, var(--el-gold) 70%, #fff);
  box-shadow: 0 10px 24px rgba(110, 15, 31, 0.2);
}
.nh-person__photo img { width: 100%; height: 100%; object-fit: cover; }

.nh-meta { margin-top: 8px; }
.nh-meta__date {
  margin-top: 14px;
  font: 600 clamp(2.2rem, 10vw, 3rem)/1.1 var(--el-font-display);
  letter-spacing: .06em;
  color: var(--el-velvet);
}
.nh-meta__lunar {
  margin-top: 6px;
  font-size: 13px;
  color: var(--el-muted);
  font-style: italic;
}
.nh-meta__venue {
  margin-top: 18px;
  font-family: var(--el-font-display);
  font-size: 1.2rem;
  color: var(--el-ink);
}
.nh-meta__city { margin-top: 6px; font-size: 13px; color: var(--el-muted); letter-spacing: 0.12em; }
.nh-maps {
  display: inline-flex;
  margin-top: 16px;
  padding: 10px 18px;
  border: 1px solid color-mix(in srgb, var(--el-accent) 45%, transparent);
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--el-accent);
}

.nh-events { display: grid; gap: 16px; margin-top: 26px; }
.nh-event {
  padding: 26px 16px;
  border: 1px solid var(--nh-line);
  outline: 1px solid color-mix(in srgb, var(--el-gold) 20%, transparent);
  outline-offset: -6px;
  background: color-mix(in srgb, var(--el-velvet) 70%, #230008);
}
.nh-event__label {
  font: 400 2.3rem/1.3 var(--el-font-script);
  color: var(--nh-champagne);
}
.nh-event__time {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 10px;
  font-size: 12px;
  letter-spacing: 0.16em;
  color: color-mix(in srgb, #fff 80%, transparent);
}
.nh-event__time strong { font: 600 1.6rem var(--el-font-display); }
.nh-event__place {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.5;
  color: color-mix(in srgb, #fff 72%, transparent);
}
.nh-event__maps {
  display: inline-block;
  margin-top: 12px;
  padding: 10px 18px;
  border: 1px solid var(--nh-line);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--nh-champagne);
  text-decoration: none;
}

.nh-schedule {
  list-style: none;
  padding: 0;
  margin: 24px auto;
  max-width: 320px;
  text-align: left;
}
.nh-schedule li {
  display: grid;
  grid-template-columns: 74px 1fr;
  font-size: 14px;
}
.nh-schedule__time { padding: 13px 0; color: var(--nh-champagne); letter-spacing: 0.08em; }
.nh-schedule__label { position: relative; padding: 13px 0 13px 21px; border-left: 1px solid var(--nh-line); }
.nh-schedule__label::before {
  content: ""; position: absolute; top: 19px; left: -5px;
  width: 9px; height: 9px; background: var(--el-gold); transform: rotate(45deg);
}

.nh-cal {
  margin: 22px auto 0;
  max-width: 280px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--el-gold) 35%, transparent);
  background: color-mix(in srgb, #000 16%, transparent);
}
.nh-cal__head {
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--el-gold);
  margin-bottom: 12px;
}
.nh-cal__grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  font-size: 11px;
}
.nh-cal__dow { opacity: 0.55; padding: 4px 0; }
.nh-cal__day { padding: 7px 0; border-radius: 50%; }
.nh-cal__day.is-event {
  background: var(--el-gold);
  color: var(--el-velvet);
  font-weight: 600;
}

.nh-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 6px;
  margin: 26px 0 16px;
}
.nh-gallery button {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 2px solid var(--nh-paper);
}
.nh-gallery button:first-child:nth-last-child(n+3) { grid-area: span 2 / span 2; aspect-ratio: auto; }
.nh-gallery button:only-child { grid-column: 1 / -1; }
.nh-gallery:has(> button:nth-child(2):last-child) { grid-template-columns: 1fr 1fr; }
.nh-gallery button:nth-child(4):last-child { grid-column: span 3; aspect-ratio: auto; }
.nh-gallery button:nth-child(5):last-child { grid-column: span 2; aspect-ratio: auto; }
.nh-gallery img, .nh-gallery span {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: 50% 32%;
}
.nh-gallery span {
  display: grid; place-items: center;
  background: rgba(40, 0, 10, .48);
  font: 600 1.8rem var(--el-font-display);
}

/* Wedding films */
.nh-films {
  background: var(--nh-paper);
  padding: 46px 22px 32px;
  border-block: 4px double var(--nh-line);
  color: var(--el-velvet);
}
.nh-films .nh-kicker { color: var(--el-accent); }
.nh-films .nh-title {
  color: var(--el-velvet);
  font: 400 clamp(2.4rem, 10vw, 3.2rem)/1.3 var(--el-font-script);
}
.nh-films__list { list-style: none; padding: 0; margin-top: 24px; }
.nh-film {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  text-align: left;
  border-bottom: 1px solid var(--nh-line);
  padding: 14px 0;
}
.nh-film img {
  width: 24%;
  aspect-ratio: 4/3;
  object-fit: cover;
  object-position: 50% 20%;
}
.nh-film__caption {
  display: flex;
  align-items: center;
  text-wrap: balance;
  gap: 10px;
  flex: 1;
  min-width: 0;
  font: 600 1.18rem/1.25 var(--el-font-display);
  overflow-wrap: anywhere;
}
.nh-film__number {
  flex: none;
  white-space: nowrap;
  font: 500 10px var(--el-font-sans);
  letter-spacing: .12em;
  border-right: 1px solid var(--nh-line);
  padding: 3px 9px 3px 0;
}
.nh-film__play {
  display: grid; place-items: center;
  width: 36px; height: 36px;
  border: 1px solid var(--nh-line);
  border-radius: 50%;
  transition: background .2s ease, color .2s ease;
}
.nh-film--feature {
  display: grid;
  align-items: end;
  isolation: isolate;
  padding: 22px;
  min-height: clamp(210px, 62vw, 270px);
  background: var(--el-velvet);
  color: var(--nh-paper);
  margin-bottom: 6px;
}
.nh-film--feature img, .nh-film--feature::before {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  z-index: -2;
}
.nh-film--feature::before {
  content: "";
  background: linear-gradient(transparent 20%, rgba(34, 3, 10, .24) 56%, rgba(34, 3, 10, .9));
  outline: 1px solid var(--nh-line);
  outline-offset: -8px;
  z-index: -1;
}
.nh-film--feature .nh-film__caption { font-size: 1.45rem; margin-top: 120px; }
.nh-film--feature .nh-film__play {
  position: absolute; top: min(46%, 120px); left: 50%;
  transform: translate(-50%, -50%);
  width: 54px; height: 54px;
  color: var(--el-velvet);
  background: var(--nh-paper);
  outline: 1px solid var(--nh-champagne);
  outline-offset: 5px;
}
.nh-film:is(:hover, :focus-visible) .nh-film__play {
  color: var(--nh-paper);
  background: var(--el-velvet);
}

/* Native modal keeps focus and playback controls above the invitation effects. */
.nh-viewer {
  position: fixed;
  inset: 0;
  margin: auto;
  padding: 0;
  width: min(100%, 880px);
  max-width: 100%;
  max-height: 100dvh;
  border: none;
  background: transparent;
  color: var(--nh-paper);
}
.nh-viewer::backdrop { background: rgba(19, 2, 7, .96); }
.nh-viewer__panel { text-align: center; }
.nh-viewer__panel :is(img, video, iframe) {
  display: block;
  margin: auto;
  border: none;
  width: 100%;
  max-height: calc(100dvh - 168px);
  object-fit: contain;
}
.nh-viewer__panel video { background: #000; }
.nh-viewer__panel iframe { aspect-ratio: 16/9; }
.nh-viewer__panel a { display: inline-block; font-size: 13px; padding: 12px; text-decoration: underline; }
.nh-viewer__bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  font: 600 1.25rem var(--el-font-display);
  text-align: left;
  overflow-wrap: anywhere;
}
.nh-viewer__bar small { font: 500 13px var(--el-font-sans); letter-spacing: .15em; }
.nh-viewer__bar button {
  display: grid; place-items: center;
  flex-shrink: 0;
  width: 44px; height: 44px;
  border: 1px solid var(--nh-line);
  border-radius: 50%;
  color: var(--nh-champagne);
  font: 400 28px/1 Arial, sans-serif;
}

.nh-rsvp-section {
  padding-top: 52px;
  padding-bottom: 40px;
}
.nh-rsvp-section__title {
  font-family: var(--el-font-display);
  font-weight: 600;
  letter-spacing: 0.01em;
}
.nh-rsvp-section__rule {
  display: block;
  width: 48px;
  height: 1px;
  margin: 16px auto 0;
  background: linear-gradient(90deg, transparent, var(--el-gold), transparent);
}
.nh-rsvp-section__deadline {
  margin-top: 14px;
  font-size: 13px;
  color: var(--el-muted);
  letter-spacing: 0.04em;
}
.nh-rsvp-section__deadline span {
  display: inline-block;
  margin-left: 0.35em;
  color: var(--el-velvet);
  font-family: var(--el-font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.nh-rsvp {
  margin-top: 28px;
  display: grid;
  gap: 26px;
  text-align: left;
}
.nh-field {
  display: grid;
  gap: 10px;
}
.nh-field__label {
  font-family: var(--el-font-sans);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--el-velvet) 70%, var(--el-muted));
}
.nh-field__input {
  width: 100%;
  border: 0;
  border-bottom: 1px solid color-mix(in srgb, var(--el-velvet) 22%, transparent);
  background: transparent;
  padding: 8px 0 12px;
  font-family: var(--el-font-display);
  font-size: clamp(1.35rem, 5.5vw, 1.7rem);
  font-weight: 500;
  color: var(--el-ink);
  outline: none;
  transition: border-color 0.25s ease;
}
.nh-field__input:focus {
  border-bottom-color: var(--el-gold);
}

.nh-seg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  padding: 3px;
  border: 1px solid color-mix(in srgb, var(--el-gold) 55%, var(--el-velvet) 20%);
  background: color-mix(in srgb, #fff 55%, var(--nh-paper));
}
.nh-seg button {
  min-height: 44px;
  padding: 11px 10px;
  font-family: var(--el-font-display);
  font-size: 0.95rem;
  letter-spacing: 0.04em;
  color: var(--el-velvet);
  transition: background 0.25s ease, color 0.25s ease;
}
.nh-seg button[aria-pressed="true"] {
  background: var(--el-velvet);
  color: var(--el-on-accent);
}

.nh-submit {
  margin-top: 6px;
  width: 100%;
  padding: 16px 18px;
  background: var(--el-velvet);
  color: var(--el-on-accent);
  font-family: var(--el-font-sans);
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  font-size: 11px;
  box-shadow: 0 12px 28px color-mix(in srgb, var(--el-velvet) 28%, transparent);
  transition: background 0.2s ease, transform 0.2s ease;
}
.nh-submit:hover:not(:disabled) {
  background: color-mix(in srgb, var(--el-velvet) 88%, #000);
}
.nh-submit:active:not(:disabled) { transform: translateY(1px); }
.nh-submit:disabled { opacity: 0.55; cursor: wait; }

.nh-error {
  margin: 0;
  color: var(--el-velvet);
  font-size: 13px;
  text-align: center;
}
.nh-rsvp-done {
  margin-top: 36px;
  padding-top: 28px;
  border-top: 1px solid color-mix(in srgb, var(--el-gold) 40%, transparent);
}
.nh-thanks {
  font-family: var(--el-font-script);
  font-size: clamp(2rem, 8vw, 2.6rem);
  color: var(--el-velvet);
  text-align: center;
  line-height: 1.15;
}
.nh-preview {
  display: block;
  margin-top: 12px;
  font-size: 12px;
  color: var(--el-muted);
  text-align: center;
}

.nh-gift__btn {
  margin: 20px auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: var(--el-gold);
}
.nh-gift__env {
  width: 120px;
  height: 80px;
  position: relative;
  filter: drop-shadow(0 10px 18px rgba(0,0,0,0.35));
}
.nh-gift__env-body {
  position: absolute; inset: 0;
  background: linear-gradient(160deg, #c45c6a, #9b1b2f);
  border-radius: 3px;
}
.nh-gift__env-flap {
  position: absolute; left: 0; right: 0; top: 0; height: 48%;
  background: #6e0f1f;
  clip-path: polygon(0 0, 50% 100%, 100% 0);
}
.nh-gift__hint { font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; }
.nh-sheet {
  position: fixed; inset: 0; z-index: 90;
  display: grid; place-items: end center;
  background: rgba(20, 0, 6, 0.55);
}
.nh-sheet__panel {
  width: min(100%, var(--nh-col));
  max-height: 85vh;
  overflow: auto;
  background: var(--nh-paper);
  color: var(--el-ink);
  padding: 24px 20px 32px;
  border-radius: 16px 16px 0 0;
}
.nh-sheet__title {
  font-family: var(--el-font-display);
  font-size: 1.5rem;
  text-align: center;
}
.nh-sheet__close {
  position: absolute;
  right: 16px; top: 12px;
  font-size: 22px;
  color: var(--el-muted);
}
.nh-gift__list { display: grid; gap: 16px; margin-top: 20px; }
.nh-gift__card {
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--el-accent) 25%, transparent);
  text-align: center;
}
.nh-gift__qr { width: 140px; height: 140px; object-fit: cover; margin: 0 auto 12px; }
.nh-gift__bank { font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--el-muted); }
.nh-gift__account { margin-top: 6px; font-family: var(--el-font-display); font-size: 1.15rem; }
.nh-gift__owner { margin-top: 4px; font-size: 13px; color: var(--el-muted); }
.nh-copy {
  margin-top: 12px;
  padding: 8px 14px;
  border: 1px solid var(--el-accent);
  color: var(--el-accent);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.nh-footer {
  padding: 48px 22px 100px;
  text-align: center;
}
.nh-footer__msg {
  font-family: var(--el-font-script);
  font-size: 1.7rem;
  color: #fff;
  line-height: 1.35;
}
.nh-footer__names {
  margin-top: 18px;
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--el-gold);
}
.nh-footer__credit {
  margin-top: 22px;
  font-size: 11px;
  opacity: 0.55;
}

.nh-dock {
  position: fixed;
  right: max(16px, calc(50vw - var(--nh-col) / 2 + 16px));
  bottom: 20px;
  z-index: 70;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.nh-dock__btn {
  width: 36px; height: 36px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--el-gold) 55%, transparent);
  background: radial-gradient(
    circle at 35% 30%,
    color-mix(in srgb, var(--el-gold) 88%, #fff),
    var(--el-gold) 55%,
    color-mix(in srgb, var(--el-gold) 55%, var(--el-velvet))
  );
  color: var(--el-velvet);
  display: grid; place-items: center;
  box-shadow: 0 8px 18px color-mix(in srgb, var(--el-velvet) 35%, transparent);
  font-size: 15px;
  cursor: pointer;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}
.nh-dock__btn--music.is-playing {
  border-color: var(--el-velvet);
  box-shadow:
    0 0 0 2px color-mix(in srgb, var(--el-velvet) 28%, transparent),
    0 8px 18px color-mix(in srgb, var(--el-velvet) 35%, transparent);
  animation: nh-dock-spin 4s linear infinite;
}
@keyframes nh-dock-spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 420px) {
  .nh-column { max-width: 100%; box-shadow: none; }
  .nh-dock { right: 16px; }
}
`;
