'use client';

import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NH } from './assets';
import { imageUrl, list } from './fields';
import { useNhungHy } from './context';

type Seat = { x: number; y: number; r: number; w: number };

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Non-overlapping 2-column seats relative to stage center. */
function buildSeats(count: number): { seats: Seat[]; stageH: number } {
  const cols = 2;
  const cardW = 118;
  const cardH = 158;
  const gapX = 22;
  const gapY = 24;
  const rows = Math.max(1, Math.ceil(count / cols));
  const stageW = cols * cardW + (cols - 1) * gapX;
  const stageH = rows * cardH + (rows - 1) * gapY;
  const tilts = [-6, 5, 4, -5, -3, 6];

  const seats = Array.from({ length: count }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    return {
      x: col * (cardW + gapX) + cardW / 2 - stageW / 2,
      y: row * (cardH + gapY) + cardH / 2 - stageH / 2,
      r: tilts[i % tilts.length],
      w: cardW,
    };
  });

  return { seats, stageH: stageH + 32 };
}

function shuffleStable(urls: string[]): string[] {
  const items = urls.map((url, i) => ({ url, i }));
  items.sort((a, b) => {
    let ha = a.i * 17;
    let hb = b.i * 17;
    for (let k = 0; k < a.url.length; k += 1) ha = (ha + a.url.charCodeAt(k) * (k + 3)) % 997;
    for (let k = 0; k < b.url.length; k += 1) hb = (hb + b.url.charCodeAt(k) * (k + 3)) % 997;
    return ha - hb || a.i - b.i;
  });
  return items.map((x) => x.url);
}

export default function Gallery() {
  const { data, t, groom, bride, lowPower } = useNhungHy();
  const albumKey = list(data.album)
    .map(imageUrl)
    .filter(Boolean)
    .join('|');

  const photos = useMemo(() => {
    const fromData = albumKey ? albumKey.split('|').filter(Boolean) : [];
    const raw = fromData.length ? fromData : [...NH.album];
    return shuffleStable(raw).slice(0, 6);
  }, [albumKey]);

  const { seats, stageH } = useMemo(() => buildSeats(photos.length), [photos.length]);

  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.28 });
  const [active, setActive] = useState<number | null>(null);

  const hold = lowPower ? 0.15 : 0.55;
  const stagger = lowPower ? 0.28 : 0.55;
  const flight = lowPower ? 0.7 : 1.15;

  const step = useCallback(
    (dir: number) =>
      setActive((i) => (i == null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (active == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, step]);

  if (!photos.length) return null;

  return (
    <section className="nh-section nh-velvet nh-gallery-section" id="nh-gallery" aria-labelledby="nh-gallery-title">
      <p className="nh-kicker">{t.gallery}</p>
      <h2 id="nh-gallery-title" className="nh-title">
        {t.gallery}
      </h2>
      <p className="nh-lead">{t.galleryLead}</p>

      <div ref={stageRef} className="nh-album" data-slot="album" style={{ height: stageH }}>
        {photos.map((src, i) => {
          const s = seats[i];
          const pile = {
            x: (i - (photos.length - 1) / 2) * 2,
            y: i * 1.5,
            rotate: (i % 2 === 0 ? -1 : 1) * (2 + (i % 3)),
            scale: 0.92,
          };
          const delay = hold + i * stagger;

          return (
            <motion.button
              key={`${src}-${i}`}
              type="button"
              className="nh-album__card"
              style={{
                width: s.w,
                marginLeft: -s.w / 2,
                zIndex: i + 1,
              }}
              initial={pile}
              animate={
                inView
                  ? { x: s.x, y: s.y, rotate: s.r, scale: 1 }
                  : pile
              }
              transition={{
                x: { duration: flight, delay, ease: EASE_OUT },
                y: { duration: flight, delay, ease: EASE_OUT },
                rotate: { duration: flight, delay, ease: EASE_OUT },
                scale: { duration: flight * 0.9, delay, ease: EASE_OUT },
              }}
              whileHover={inView ? { scale: 1.04, transition: { duration: 0.25 } } : undefined}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActive(i)}
              aria-label={`${t.gallery} ${i + 1}`}
            >
              <img src={src} alt={`${groom} & ${bride} — ${i + 1}`} loading="lazy" draggable={false} />
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {active != null ? (
          <motion.div
            className="nh-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={active}
                src={photos[active]}
                alt={`${groom} & ${bride} — ${active + 1}`}
                className="nh-lightbox__img"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.55}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) step(1);
                  else if (info.offset.x > 60) step(-1);
                }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <p className="nh-lightbox__count">
              {active + 1} / {photos.length}
            </p>
            <button
              type="button"
              className="nh-lightbox__nav nh-lightbox__nav--prev"
              aria-label={t.prev}
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              ‹
            </button>
            <button
              type="button"
              className="nh-lightbox__nav nh-lightbox__nav--next"
              aria-label={t.next}
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              ›
            </button>
            <button
              type="button"
              className="nh-lightbox__close"
              aria-label={t.close}
              onClick={() => setActive(null)}
            >
              ×
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
