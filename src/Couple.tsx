'use client';

import { NH } from './assets';
import { fieldStyle, text, usableMediaUrl } from './fields';
import { useNhungHy } from './context';
import Reveal from './Reveal';

export default function Couple() {
  const { data, t, groom, bride } = useNhungHy();
  const groomTitle = text(data.groomTitle) || 'Trưởng nam';
  const brideTitle = text(data.brideTitle) || 'Thứ nữ';
  const groomPhoto = usableMediaUrl(text(data.groomPhoto), NH.groom);
  const bridePhoto = usableMediaUrl(text(data.bridePhoto), NH.bride);

  return (
    <section className="nh-section nh-section--paper" id="nh-couple" aria-labelledby="nh-couple-title">
      <p className="nh-kicker">{t.couple}</p>
      <h2 id="nh-couple-title" className="nh-title nh-title--paper">
        {groom.split(/\s+/).slice(-1)[0]} & {bride.split(/\s+/).slice(-1)[0]}
      </h2>
      <div className="nh-couple">
        <Reveal y={24}>
          <article className="nh-person">
            {groomPhoto ? (
              <div className="nh-person__photo">
                <img src={groomPhoto} alt={groom} data-slot="groomPhoto" />
              </div>
            ) : null}
            <p className="nh-person__role" data-slot="groomTitle" style={fieldStyle(data.groomTitle)}>
              {groomTitle}
            </p>
            <p className="nh-person__name" data-slot="groomName" style={fieldStyle(data.groomName)}>
              {groom}
            </p>
          </article>
        </Reveal>
        <Reveal delay={0.12} y={24}>
          <article className="nh-person">
            {bridePhoto ? (
              <div className="nh-person__photo">
                <img src={bridePhoto} alt={bride} data-slot="bridePhoto" />
              </div>
            ) : null}
            <p className="nh-person__role" data-slot="brideTitle" style={fieldStyle(data.brideTitle)}>
              {brideTitle}
            </p>
            <p className="nh-person__name" data-slot="brideName" style={fieldStyle(data.brideName)}>
              {bride}
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
