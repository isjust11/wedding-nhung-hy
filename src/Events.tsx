'use client';

import { list, text, type EventItem } from './fields';
import { useNhungHy } from './context';
import Reveal from './Reveal';

export default function Events() {
  const { data, t } = useNhungHy();
  const events = list<EventItem>(data.events).filter((e) => text(e.label));
  if (!events.length) return null;

  return (
    <section className="nh-section nh-velvet" id="nh-events">
      <p className="nh-kicker">{t.ceremonies}</p>
      <h2 className="nh-title">{t.ceremonies}</h2>
      <div className="nh-events" data-slot="events">
        {events.map((ev, i) => {
          const maps = text(ev.mapsUrl);
          const place = [text(ev.venue), text(ev.address)].filter(Boolean).join(' · ');
          return (
            <Reveal key={i} delay={i * 0.08} y={24}>
              <article className="nh-event">
                <h3 className="nh-event__label">{text(ev.label)}</h3>
                <p className="nh-event__time">
                  {[text(ev.time), text(ev.dateDisplay)].filter(Boolean).join(' · ')}
                </p>
                {place ? <p className="nh-event__place">{place}</p> : null}
                {maps ? (
                  <a className="nh-event__maps" href={maps} target="_blank" rel="noreferrer">
                    {t.directions} {text(ev.label)}
                  </a>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
