'use client';

import { NH } from './assets';
import { imageUrl, list } from './fields';
import { useNhungHy } from './context';
import Reveal from './Reveal';

export default function Gallery() {
  const { data, t, groom, bride } = useNhungHy();
  const fromData = list(data.album).map(imageUrl).filter(Boolean);
  const photos = (fromData.length ? fromData : [...NH.album]).slice(0, 4);
  if (!photos.length) return null;

  return (
    <section className="nh-section nh-velvet" id="nh-gallery" aria-labelledby="nh-gallery-title">
      <p className="nh-kicker">{t.gallery}</p>
      <h2 id="nh-gallery-title" className="nh-title">
        {t.gallery}
      </h2>
      <p className="nh-lead">{t.galleryLead}</p>
      <div className="nh-gallery" data-slot="album">
        {photos.map((src, i) => (
          <Reveal key={i} className="nh-fan-wrap" delay={i * 0.1} y={28}>
            <img className="nh-fan" src={src} alt={`${groom} & ${bride} — ${i + 1}`} loading="lazy" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
