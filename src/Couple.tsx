'use client';

import { NH } from './assets';
import { fieldStyle, text, usableMediaUrl } from './fields';
import { useNhungHy } from './context';
import Reveal from './Reveal';

export default function Couple() {
  const { data, groom, bride } = useNhungHy();
  const groomTitle = text(data.groomTitle) || 'Trưởng nam';
  const brideTitle = text(data.brideTitle) || 'Thứ nữ';
  const groomPhoto = usableMediaUrl(text(data.groomPhoto), NH.groom);
  const bridePhoto = usableMediaUrl(text(data.bridePhoto), NH.bride);

  return (
    <section className="nh-section nh-section--paper" id="nh-couple">
      <div className="nh-couple">
        <Reveal y={24}>
          <div>
            <p className="nh-person__role" data-slot="groomTitle" style={fieldStyle(data.groomTitle)}>
              {groomTitle}
            </p>
            <p className="nh-person__name" data-slot="groomName" style={fieldStyle(data.groomName)}>
              {groom}
            </p>
            {groomPhoto ? (
              <div className="nh-person__photo">
                <img src={groomPhoto} alt="" data-slot="groomPhoto" />
              </div>
            ) : null}
          </div>
        </Reveal>
        <Reveal delay={0.12} y={24}>
          <div>
            <p className="nh-person__role" data-slot="brideTitle" style={fieldStyle(data.brideTitle)}>
              {brideTitle}
            </p>
            <p className="nh-person__name" data-slot="brideName" style={fieldStyle(data.brideName)}>
              {bride}
            </p>
            {bridePhoto ? (
              <div className="nh-person__photo">
                <img src={bridePhoto} alt="" data-slot="bridePhoto" />
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
