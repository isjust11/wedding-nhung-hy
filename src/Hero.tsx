'use client';

import { NH } from './assets';
import { fieldStyle, text, usableMediaUrl } from './fields';
import { useNhungHy } from './context';

export default function Hero() {
  const { data, t, groom, bride } = useNhungHy();
  const dateDisplay = text(data.eventDateDisplay);
  const couplePhoto =
    usableMediaUrl(text(data.couplePhoto)) || usableMediaUrl(text(data.coverImage)) || NH.cover;
  const shortGroom = groom.split(/\s+/).slice(-2).join(' ') || groom;
  const shortBride = bride.split(/\s+/).slice(-2).join(' ') || bride;

  return (
    <header className="nh-hero nh-velvet" id="nh-top">
      <img className="nh-hero__cloud nh-hero__cloud--l" src={NH.cloud} alt="" aria-hidden="true" />
      <img className="nh-hero__cloud nh-hero__cloud--r" src={NH.cloud} alt="" aria-hidden="true" />

      <div className="nh-hero__sides" aria-hidden="true">
        <span className="nh-hero__side">{t.groomSide}</span>
        <span className="nh-hero__side">{t.brideSide}</span>
      </div>
      <img className="nh-hero__hy" src={NH.hy} alt="" aria-hidden="true" />
      <p className="nh-hero__eyebrow">{t.songHy}</p>
      <h1 className="nh-hero__names">
        <span data-slot="groomName" style={fieldStyle(data.groomName)}>
          {shortGroom}
        </span>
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
        <div className="nh-hero__card">
          <div className="nh-hero__photo">
            <img src={couplePhoto} alt={`${groom} & ${bride}`} data-slot="couplePhoto" />
            <p className="nh-hero__photo-cap">
              {shortGroom} & {shortBride}
            </p>
            {dateDisplay ? <p className="nh-hero__photo-date">{dateDisplay}</p> : null}
          </div>
          <img className="nh-hero__pocket-img" src={NH.envelopeOpen} alt="" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
