'use client';

import { useState } from 'react';
import { NH, resolveAsset } from './assets';
import { imageUrl, isFieldVisible, list } from './fields';
import { useNhungHy } from './context';
import MediaViewer from './MediaViewer';

export default function Gallery() {
  const { data, t } = useNhungHy();
  const [viewing, setViewing] = useState<number | null>(null);
  const photos = data.album == null ? [...NH.album] : list(data.album).map(imageUrl).filter(Boolean).map(resolveAsset);
  if (!isFieldVisible(data.album) || !photos.length) return null;
  const tiles = photos.slice(0, 6);

  return (
    <section className="nh-section nh-velvet" id="nh-gallery">
      <p className="nh-kicker">{t.gallery}</p>
      <h2 className="nh-title">{t.albumTitle}</h2>
      <div className="nh-gallery" data-slot="album">
        {tiles.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => setViewing(i)}
            aria-label={`${t.albumTitle} ${i + 1} / ${photos.length}`}
            aria-haspopup="dialog"
          >
            <img src={src} alt="" loading="lazy" />
            {i === tiles.length - 1 && photos.length > tiles.length && (
              <span>+{photos.length - tiles.length}</span>
            )}
          </button>
        ))}
      </div>
      {viewing !== null && photos[viewing] && (
        <MediaViewer items={photos} index={viewing} onSelect={setViewing} onClose={() => setViewing(null)} />
      )}
    </section>
  );
}
