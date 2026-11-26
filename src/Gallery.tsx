'use client';

import { NH } from './assets';
import { imageUrl, list } from './fields';
import { useNhungHy } from './context';
import Reveal from './Reveal';

export default function Gallery() {
  const { data, t } = useNhungHy();
  const fromData = list(data.album).map(imageUrl).filter(Boolean);
  const photos = (fromData.length ? fromData : [...NH.album]).slice(0, 4);
  if (!photos.length) return null;

  return (
    <section className="nh-section nh-velvet" id="nh-gallery">
      <p className="nh-kicker">{t.gallery}</p>
      <h2 className="nh-title">{t.gallery}</h2>
      <div className="nh-gallery" data-slot="album">
        {photos.map((src, i) => (
          <Reveal key={i} className="nh-fan-wrap" delay={i * 0.1} y={28}>
            <img className="nh-fan" src={src} alt="" loading="lazy" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
