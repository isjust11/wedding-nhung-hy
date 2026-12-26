'use client';

import { useNhungHy } from './context';
import type { Film } from './films';

export default function Videos({ films, onPlay }: { films: Film[]; onPlay: (index: number) => void }) {
  const { t } = useNhungHy();
  if (!films.length) return null;

  return (
    <section className="nh-section nh-films" id="nh-videos" aria-labelledby="nh-film-title">
      <p className="nh-kicker">{t.films}</p>
      <h2 className="nh-title" id="nh-film-title">{t.filmTitle}</h2>
      <ol className="nh-films__list" data-slot="videos">
        {films.map((film, index) => (
          <li key={`${film.url}-${index}`}>
            <button
              type="button"
              className={`nh-film${index === 0 ? ' nh-film--feature' : ''}`}
              onClick={() => onPlay(index)}
              aria-haspopup="dialog"
              aria-label={`${t.playFilm}: ${film.title}`}
            >
              <img src={film.poster} alt="" loading="lazy" />
              <span className="nh-film__caption">
                <span className="nh-film__number">{String(index + 1).padStart(2, '0')}</span>
                {film.title}
              </span>
              <span className="nh-film__play" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M5 3.5a1 1 0 0 1 1.5-.87l11 6.5a1 1 0 0 1 0 1.74l-11 6.5A1 1 0 0 1 5 16.5z" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
