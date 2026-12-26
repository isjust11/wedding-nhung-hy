'use client';

import { useEffect, useRef, useState } from 'react';
import { useNhungHy } from './context';
import type { Film } from './films';

function FilmPlayer({ film }: { film: Film }) {
  const { t } = useNhungHy();
  const [failed, setFailed] = useState(false);
  return (
    <>
      {film.youtubeId ? (
        <iframe
          title={film.title}
          src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&playsinline=1&rel=0`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : failed ? (
        <p role="alert">{t.filmError}</p>
      ) : (
        <video
          aria-label={film.title}
          src={film.url}
          poster={film.poster}
          controls
          playsInline
          autoPlay
          onError={() => setFailed(true)}
        />
      )}
      {failed || film.youtubeId ? (
        <a href={film.url} target="_blank" rel="noopener noreferrer">{t.openFilm} ↗</a>
      ) : null}
    </>
  );
}

type ViewerProps = {
  items: string[] | Film[];
  index: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

export default function MediaViewer({ items, index, onSelect, onClose }: ViewerProps) {
  const { t } = useNhungHy();
  const dialog = useRef<HTMLDialogElement>(null);
  const current = items[index];
  const title = typeof current === 'string' ? t.albumTitle : current.title;
  const step = (delta: number) => onSelect((index + delta + items.length) % items.length);

  useEffect(() => {
    const node = dialog.current!;
    const previous = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      className="nh-viewer"
      ref={dialog}
      aria-label={title}
      onCancel={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !document.fullscreenElement) {
          e.preventDefault();
          onClose();
          return;
        }
        if (e.target instanceof HTMLVideoElement || items.length < 2) return;
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
    >
      <div className="nh-viewer__panel">
        <div className="nh-viewer__bar">
          <span aria-live="polite">{title}</span>
          <button type="button" aria-label={t.close} onClick={onClose}>×</button>
        </div>
        {typeof current === 'string' ? (
          <img src={current} alt={`${title} ${index + 1}`} />
        ) : (
          <FilmPlayer key={`${index}-${current.url}`} film={current} />
        )}
        {items.length > 1 && (
          <div className="nh-viewer__bar">
            <button type="button" aria-label={t.previous} onClick={() => step(-1)}>‹</button>
            <small aria-live="polite">{index + 1} / {items.length}</small>
            <button type="button" aria-label={t.next} onClick={() => step(1)}>›</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
