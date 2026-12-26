'use client';

import { NH, resolveAsset } from './assets';
import { fieldStyle, imageUrl, text } from './fields';
import { useNhungHy } from './context';

export default function Hero({ hasFilms }: { hasFilms: boolean }) {
  const { data, t, groom, bride } = useNhungHy();
  const dateDisplay = text(data.eventDateDisplay);
  const couplePhoto = resolveAsset(imageUrl(data.couplePhoto) || imageUrl(data.coverImage) || NH.cover);
  const shortGroom = groom.split(/\s+/).pop();
  const shortBride = bride.split(/\s+/).pop();

  return (
    <header className="nh-hero nh-velvet" id="nh-top">
      <img className="nh-hero__cloud nh-hero__cloud--l" src={NH.cloud} alt="" aria-hidden="true" />
      <img className="nh-hero__cloud nh-hero__cloud--r" src={NH.cloud} alt="" aria-hidden="true" />

      <p className="nh-hy nh-hero__hy" aria-hidden="true">
        囍
      </p>
      <p className="nh-kicker">{t.weddingDay}</p>
      <h1 className="nh-hero__names">
        <span data-slot="groomName" style={fieldStyle(data.groomName)}>
          {shortGroom}
        </span>
        <span className="nh-hero__amp">&</span>
        <span data-slot="brideName" style={fieldStyle(data.brideName)}>
          {shortBride}
        </span>
      </h1>
      {dateDisplay ? (
        <p className="nh-hero__date" data-slot="eventDateDisplay" style={fieldStyle(data.eventDateDisplay)}>
          {dateDisplay}
        </p>
      ) : null}

      <div className="nh-hero__stage">
        <img className="nh-hero__plum" src={NH.plum} alt="" aria-hidden="true" />
        <img className="nh-hero__roses" src={NH.roses} alt="" aria-hidden="true" />
        <figure className="nh-hero__photo">
          <img src={couplePhoto} alt={`${groom} & ${bride}`} data-slot="couplePhoto" />
          <figcaption className="nh-hero__photo-cap">{groom} &amp; {bride}</figcaption>
        </figure>
      </div>
      {hasFilms && (
        <a href="#nh-videos" className="nh-hero__films">
          <span aria-hidden="true">▶</span> {t.playFilm}
        </a>
      )}
    </header>
  );
}
