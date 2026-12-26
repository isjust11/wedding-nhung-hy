'use client';

import { NH, resolveAsset } from './assets';
import { fieldStyle, imageUrl, text } from './fields';
import { useNhungHy } from './context';
import Reveal from './Reveal';

export default function Couple() {
  const { data, groom, bride, t } = useNhungHy();
  const groomTitle = text(data.groomTitle) || t.groomSide;
  const brideTitle = text(data.brideTitle) || t.brideSide;
  const groomPhoto = resolveAsset(imageUrl(data.groomPhoto) || NH.groom);
  const bridePhoto = resolveAsset(imageUrl(data.bridePhoto) || NH.bride);

  return (
    <section className="nh-section nh-section--paper" id="nh-couple">
      <h2 className="nh-title">{t.couple}</h2>
      <div className="nh-couple">
        <Reveal y={24}>
          <div className="nh-person">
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
          <div className="nh-person">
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
