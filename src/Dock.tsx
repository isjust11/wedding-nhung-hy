'use client';

import { useNhungHy } from './context';

export default function Dock({
  music,
  playing,
  onToggleSound,
}: {
  music: boolean;
  playing: boolean;
  onToggleSound: () => void;
}) {
  const { t } = useNhungHy();

  return (
    <div className="nh-dock">
      {music ? (
        <button
          type="button"
          className={`nh-dock__btn nh-dock__btn--music${playing ? ' is-playing' : ''}`}
          onClick={onToggleSound}
          aria-label={playing ? t.musicOff : t.musicOn}
          aria-pressed={playing}
        >
          ♪
        </button>
      ) : null}
      <button
        type="button"
        className="nh-dock__btn"
        aria-label={t.top}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </div>
  );
}
