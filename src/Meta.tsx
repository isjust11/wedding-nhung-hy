'use client';

import { fieldStyle, text } from './fields';
import { useNhungHy } from './context';

export default function Meta() {
  const { data, t } = useNhungHy();
  const dateDisplay = text(data.eventDateDisplay);
  const lunar = text(data.lunarDate);
  const venue = text(data.venue);
  const city = text(data.city);
  const address = text(data.address);
  const mapsUrl = text(data.mapsUrl);
  if (!dateDisplay && !venue) return null;

  return (
    <section className="nh-section nh-section--paper nh-meta" id="nh-meta" aria-labelledby="nh-meta-title">
      <p className="nh-kicker">{t.venueTitle}</p>
      {dateDisplay ? (
        <h2
          id="nh-meta-title"
          className="nh-title nh-title--paper nh-meta__date"
          data-slot="eventDateDisplay"
          style={fieldStyle(data.eventDateDisplay)}
        >
          {dateDisplay}
        </h2>
      ) : (
        <h2
          id="nh-meta-title"
          className="nh-title nh-title--paper nh-meta__venue"
          data-slot="venue"
          style={fieldStyle(data.venue)}
        >
          {venue}
        </h2>
      )}
      {lunar ? (
        <p className="nh-meta__lunar" data-slot="lunarDate" style={fieldStyle(data.lunarDate)}>
          ({lunar})
        </p>
      ) : null}
      {dateDisplay && venue ? (
        <p className="nh-meta__venue" data-slot="venue" style={fieldStyle(data.venue)}>
          {venue}
        </p>
      ) : null}
      {address ? (
        <p className="nh-meta__city" data-slot="address" style={fieldStyle(data.address)}>
          {address}
        </p>
      ) : null}
      {city ? (
        <p className="nh-meta__city" data-slot="city" style={fieldStyle(data.city)}>
          {city}
        </p>
      ) : null}
      {mapsUrl ? (
        <a className="nh-maps" href={mapsUrl} target="_blank" rel="noreferrer" data-slot="mapsUrl">
          {t.directions}
        </a>
      ) : null}
    </section>
  );
}
