/** Scoped under `.nh` — velvet red + gold Song Hỷ skin via `--el-*`. */
export const NHUNG_HY_CSS = `
.nh {
  --nh-col: 420px;
  --nh-line: color-mix(in srgb, var(--el-gold) 55%, transparent);
  --nh-paper: #fff8f0;
  --nh-seal: #c9a227;
  min-height: 100vh;
  color: var(--el-on-accent);
  font-family: var(--el-font-body);
  background:
    radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--el-accent-soft) 35%, transparent), transparent 55%),
    var(--el-velvet);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.nh *, .nh *::before, .nh *::after { box-sizing: border-box; }
.nh img { display: block; max-width: 100%; }
.nh :where(button) { font: inherit; color: inherit; cursor: pointer; background: none; border: 0; padding: 0; }
.nh p, .nh h1, .nh h2, .nh h3, .nh ul { margin: 0; }
.nh a { color: inherit; }

/* Same stack as Invio style_red: SVG lattice + soft vignette + nen-nhung cover (no repeat-y seams). */
.nh-velvet {
  background-color: #8e1b26;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cg fill='none' stroke='%23D9AD55' stroke-opacity='.18'%3E%3Cpath d='M20 0v40M0 20h40'/%3E%3Crect x='10' y='10' width='20' height='20'/%3E%3Ccircle cx='20' cy='20' r='4'/%3E%3C/g%3E%3C/svg%3E"),
    radial-gradient(at 50% 30%, rgba(168, 32, 46, 0.55), rgba(90, 12, 20, 0.92)),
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
  background-color: #8e1b26;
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
  padding: 24px 18px 40px;
}
.nh-gate__panel {
  width: min(100%, 380px);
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
  display: flex;
  justify-content: space-between;
  padding: 0 4px 4px;
  position: relative;
  z-index: 1;
}
.nh-gate__lantern-img {
  width: 54px;
  height: auto;
  filter: drop-shadow(0 10px 16px rgba(0,0,0,0.35));
  animation: nh-sway 3.6s ease-in-out infinite alternate;
  transform-origin: top center;
}
.nh-gate__lantern-img--r { animation-delay: 0.55s; }
@keyframes nh-sway { from { transform: rotate(-5deg); } to { transform: rotate(5deg); } }

.nh-gate__hy {
  display: block;
  width: clamp(78px, 24vw, 112px);
  height: auto;
  margin: 6px auto 12px;
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 6px 12px rgba(0,0,0,0.4));
}
.nh-gate__title {
  font-family: var(--el-font-sans);
  font-size: 11px;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: var(--el-gold);
  position: relative;
  z-index: 1;
}
.nh-gate__dear {
  padding-top: 12px;
  font-family: var(--el-font-script);
  font-size: clamp(1.7rem, 6.5vw, 2.2rem);
  color: #fff;
  position: relative;
  z-index: 1;
}
.nh-gate__divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: min(72%, 220px);
  margin: 16px auto 0;
  position: relative;
  z-index: 1;
}
.nh-gate__divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--el-gold) 75%, transparent),
    transparent
  );
}
.nh-gate__divider-dot {
  width: 6px;
  height: 6px;
  rotate: 45deg;
  flex-shrink: 0;
  background: var(--el-gold);
  box-shadow: 0 0 10px color-mix(in srgb, var(--el-gold) 55%, transparent);
}
.nh-gate__couple {
  padding-top: 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  position: relative;
  z-index: 1;
}
.nh-gate__name {
  padding: 0;
  font-family: var(--el-font-script);
  font-size: clamp(1.85rem, 7.2vw, 2.85rem);
  letter-spacing: 0.08em;
  color: #fff;
  line-height: 1.15;
}
.nh-gate__heart {
  position: relative;
  width: 52px;
  height: 52px;
  margin: 4px 0 6px;
  display: grid;
  place-items: center;
  overflow: visible;
}
.nh-gate__heart-pulse {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  transform-origin: center center;
  filter: drop-shadow(0 0 10px rgba(212, 175, 55, 0.7));
  /* Same approach as lantern sway — plain CSS, not framer-motion (MotionConfig kills FM when OS prefers reduced motion). */
  animation: nh-heart-beat 1.55s ease-in-out infinite;
}
.nh-gate__heart-icon {
  width: 24px;
  height: 24px;
  display: block;
  overflow: visible;
}
.nh-gate__heart-aura {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 20px;
  height: 20px;
  margin: 0;
  border: 1.5px solid color-mix(in srgb, var(--el-gold) 75%, #fff);
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.4);
  box-shadow: 0 0 14px color-mix(in srgb, var(--el-gold) 50%, transparent);
  animation: nh-heart-radiate 2s ease-out infinite;
}
.nh-gate__heart-aura--2 { animation-delay: 0.65s; }
.nh-gate__heart-aura--3 { animation-delay: 1.3s; }
@keyframes nh-heart-beat {
  0%, 100% { transform: scale(1); }
  15% { transform: scale(1.28); }
  30% { transform: scale(1); }
  45% { transform: scale(1.16); }
  60% { transform: scale(1); }
}
@keyframes nh-heart-radiate {
  0% {
    opacity: 0.9;
    transform: translate(-50%, -50%) scale(0.35);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(2.6);
  }
}
.nh-gate__envelope {
  margin: 26px auto 0;
  width: min(100%, 280px);
  position: relative;
  cursor: pointer;
  filter: drop-shadow(0 18px 28px rgba(0,0,0,0.45));
  z-index: 1;
}
.nh-gate__env-img { width: 100%; height: auto; display: block; }
.nh-gate__roses {
  transform: rotate(-7.5deg);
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
  padding: 12px 28px;
  border: 1px solid var(--nh-line);
  color: var(--el-gold);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  font-size: 11px;
  background: color-mix(in srgb, #000 18%, transparent);
  position: relative;
  z-index: 1;
}
.nh-gate.is-opening .nh-gate__cta { opacity: 0; transition: opacity 0.4s; }

/* ---------- Hero ---------- */
.nh-hero {
  padding: 28px 18px 8px;
  text-align: center;
  min-height: 92vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}
.nh-hero__cloud {
  position: absolute;
  width: 88px;
  top: 86px;
  opacity: 0.88;
  pointer-events: none;
}
.nh-hero__cloud--l { left: 6px; transform: scaleX(-1); }
.nh-hero__cloud--r { right: 6px; }
.nh-hero__sides {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
  padding: 0 4px;
}
.nh-hero__side {
  writing-mode: vertical-rl;
  font-family: var(--el-font-sans);
  font-size: 10px;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: var(--el-gold);
  opacity: 0.9;
}
.nh-hero__hy {
  display: block;
  width: clamp(64px, 18vw, 88px);
  height: auto;
  margin: 4px auto 8px;
  filter: drop-shadow(0 6px 12px rgba(0,0,0,0.35));
}
.nh-hero__eyebrow {
  margin: 0 0 8px;
  font-family: var(--el-font-sans);
  font-size: 11px;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: var(--el-gold);
}
.nh-hero__names {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-family: var(--el-font-script);
  font-size: clamp(2.5rem, 11vw, 3.35rem);
  line-height: 1.05;
  color: #fff;
}
.nh-hero__heart {
  color: var(--el-gold);
  font-size: 0.42em;
  line-height: 1;
  opacity: 0.92;
  filter: drop-shadow(0 0 8px rgba(212, 175, 55, 0.45));
}
.nh-hero__amp { margin: 0 0.18em; opacity: 0.75; font-size: 0.68em; }
.nh-hero__date {
  padding-top: 8px;
  font-family: var(--el-font-sans);
  letter-spacing: 0.28em;
  font-size: 13px;
  color: color-mix(in srgb, #fff 88%, var(--el-gold));
}
.nh-hero__stage {
  margin-top: 22px;
  width: min(100%, 320px);
  position: relative;
  padding-bottom: 28px;
}
.nh-hero__plum {
  position: absolute;
  right: -18%;
  top: -8%;
  width: 58%;
  z-index: 0;
  opacity: 0.95;
  pointer-events: none;
  filter: drop-shadow(0 10px 18px rgba(0,0,0,0.25));
}
.nh-hero__roses {
  position: absolute;
  left: -16%;
  bottom: 4%;
  width: 52%;
  z-index: 4;
  pointer-events: none;
  filter: drop-shadow(0 10px 16px rgba(0,0,0,0.35));
}
.nh-hero__card {
  position: relative;
  z-index: 2;
  width: 78%;
  margin: 0 auto;
}
.nh-hero__photo {
  background: var(--nh-paper);
  padding: 10px 10px 26px;
  box-shadow: 0 18px 40px rgba(0,0,0,0.35);
  transform: rotate(3.5deg);
  position: relative;
  z-index: 3;
}
.nh-hero__photo img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}
.nh-hero__photo-cap {
  padding-top: 10px;
  text-align: center;
  color: #6e0f1f;
  font-family: var(--el-font-script);
  font-size: 1.3rem;
}
.nh-hero__photo-date {
  font-family: var(--el-font-sans);
  font-size: 11px;
  letter-spacing: 0.18em;
  color: #9b1b2f;
}
.nh-hero__pocket-img {
  transform: rotate(-7.5deg);
  display: block;
  width: 118%;
  margin: -36% 0 0 -9%;
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 16px 24px rgba(0,0,0,0.4));
}

/* ---------- Sections ---------- */
.nh-section {
  padding: 48px 22px 20px;
  text-align: center;
  position: relative;
}
.nh-section--paper {
  margin: 24px 14px;
  padding: 16px 12px;
  background: var(--nh-paper);
  color: var(--el-ink);
  border-radius: 2px;
  box-shadow: 0 16px 40px rgba(0,0,0,0.28);
  overflow: hidden;
}
.nh-decor-cloud {
  position: absolute;
  width: 72px;
  top: 18px;
  opacity: 0.55;
  pointer-events: none;
  filter: sepia(0.3);
}
.nh-decor-cloud--l { left: 8px; transform: scaleX(-1); }
.nh-decor-cloud--r { right: 8px; }
.nh-kicker {
  font-family: var(--el-font-sans);
  font-size: 11px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--el-gold);
}
.nh-section--paper .nh-kicker { color: var(--el-accent); }
.nh-title {
  margin-top: 10px;
  font-family: var(--el-font-display);
  font-size: clamp(1.7rem, 6vw, 2.2rem);
  font-weight: 600;
  color: #fff;
}
.nh-section--paper .nh-title,
.nh-title--paper { color: var(--el-ink); }
.nh-lead {
  margin: 12px auto 0;
  max-width: 28ch;
  font-size: 14px;
  line-height: 1.7;
  color: color-mix(in srgb, #fff 78%, transparent);
}
.nh-section--paper .nh-lead { color: var(--el-muted); }
.nh-lead--stack {
  display: grid;
  gap: 4px;
}
.nh-lead--stack p { margin: 0; }
.nh-break {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: min(70%, 240px);
  margin: 8px auto 4px;
  padding: 4px 0 10px;
}
.nh-break__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--el-gold) 70%, transparent),
    transparent
  );
}
.nh-break__hy {
  width: 22px;
  height: auto;
  opacity: 0.9;
  filter: drop-shadow(0 2px 6px rgba(0,0,0,0.3));
}

.nh-families {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 28px;
}
.nh-seal {
  padding: 18px 10px;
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
  font-size: 14px;
  line-height: 1.55;
  color: var(--el-ink);
}
.nh-seal__addr {
  margin-top: 10px;
  font-size: 11px;
  color: var(--el-muted);
  line-height: 1.45;
}

.nh-couple { display: grid; gap: 28px; margin-top: 24px; }
.nh-person { display: grid; justify-items: center; }
.nh-person__role {
  margin-top: 12px;
  font-size: 11px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--el-accent);
}
.nh-person__name {
  margin-top: 6px;
  font-family: var(--el-font-display);
  font-size: 1.65rem;
  color: var(--el-ink);
}
.nh-person__photo {
  margin: 0 auto;
  width: 148px;
  height: 148px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(110, 15, 31, 0.18);
  border: 3px solid color-mix(in srgb, var(--el-gold) 70%, #fff);
  box-shadow: 0 10px 24px rgba(110, 15, 31, 0.2);
}
.nh-person__photo img { width: 100%; height: 100%; object-fit: cover; }

.nh-meta { margin-top: 8px; }
.nh-meta__date {
  font-family: var(--el-font-display);
  font-size: clamp(1.5rem, 5vw, 1.9rem);
  color: var(--el-ink);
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

.nh-events { display: grid; gap: 16px; margin-top: 24px; }
.nh-event {
  padding: 18px 16px;
  border: 1px solid color-mix(in srgb, var(--el-gold) 40%, transparent);
  background: color-mix(in srgb, #000 18%, transparent);
  text-align: left;
}
.nh-event__index {
  margin: 0 0 8px;
  font-family: var(--el-font-sans);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: color-mix(in srgb, var(--el-gold) 70%, #fff);
}
.nh-event__label {
  font-family: var(--el-font-display);
  font-size: 1.25rem;
  color: var(--el-gold);
}
.nh-event__time {
  margin-top: 6px;
  font-size: 12px;
  letter-spacing: 0.16em;
  color: color-mix(in srgb, #fff 80%, transparent);
}
.nh-event__place {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.5;
  color: color-mix(in srgb, #fff 72%, transparent);
}
.nh-event__maps {
  display: inline-block;
  margin-top: 12px;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--el-gold) !important;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.nh-schedule {
  list-style: none;
  padding: 0;
  margin: 22px 0 0;
  text-align: left;
}
.nh-schedule li {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--el-gold) 25%, transparent);
  font-size: 14px;
}
.nh-schedule__time { color: var(--el-gold); letter-spacing: 0.08em; }
.nh-schedule__label { color: color-mix(in srgb, #fff 88%, transparent); }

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
  color: var(--el-gold) !important;
}
.nh-cal__dow { opacity: 0.55; padding: 4px 0; }
.nh-cal__day { padding: 7px 0; border-radius: 50%; }
.nh-cal__day.is-event {
  background: var(--el-gold);
  color: var(--el-velvet);
  font-weight: 600;
}

/* Cluster → one-by-one seats (non-overlapping grid) */
.nh-gallery-section {
  overflow: hidden;
}
.nh-album {
  position: relative;
  z-index: 0;
  isolation: isolate;
  margin: 18px auto 8px;
  max-width: 280px;
  overflow: visible;
  /* Smooth compositor layer for framer transforms */
  transform: translateZ(0);
}
.nh-album__card {
  position: absolute;
  left: 50%;
  top: 50%;
  display: block;
  padding: 7px 7px 18px;
  margin-top: -79px;
  border: 0;
  border-radius: 2px;
  background: #fff8f0;
  box-shadow:
    0 10px 22px rgba(0, 0, 0, 0.28),
    0 1px 0 rgba(255, 248, 240, 0.8) inset;
  cursor: pointer;
  transform-origin: center center;
  -webkit-tap-highlight-color: transparent;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.nh-album__card img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 1px;
  background: rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.nh-album__card:focus-visible {
  outline: 2px solid var(--el-gold);
  outline-offset: 3px;
}

.nh-lightbox {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(40, 12, 18, 0.92);
}
.nh-lightbox__img {
  max-width: min(92vw, 420px);
  max-height: 78vh;
  object-fit: contain;
  border: 4px solid #fff8f0;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
  touch-action: pan-y;
}
.nh-lightbox__count {
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  margin: 0;
  color: #fff8f0;
  font-family: var(--el-font-sans);
  font-size: 12px;
  letter-spacing: 0.22em;
}
.nh-lightbox__nav,
.nh-lightbox__close {
  position: absolute;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 248, 240, 0.35);
  background: rgba(255, 248, 240, 0.1);
  color: #fff8f0 !important;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
}
.nh-lightbox__nav--prev { left: 12px; }
.nh-lightbox__nav--next { right: 12px; }
.nh-lightbox__close { top: 14px; right: 14px; }

.nh-rsvp-section {
  padding-top: 22px;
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
  letter-spacing: 0.1em;
}
.nh-footer__names {
  padding-top: 18px;
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--el-gold);
}
.nh-footer__credit {
  padding-top: 22px;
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
