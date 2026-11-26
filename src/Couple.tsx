'use client';

import { NH } from './assets';
import { fieldStyle, text } from './fields';
import { useNhungHy } from './context';

export default function Couple() {
  const { data, groom, bride } = useNhungHy();
  const groomTitle = text(data.groomTitle) || 'Trưởng nam';
  const brideTitle = text(data.brideTitle) || 'Thứ nữ';
  const groomPhoto = text(data.groomPhoto) || NH.groom;
  const bridePhoto = text(data.bridePhoto) || NH.bride;

  return (
    <section className="nh-section nh-section--paper" id="nh-couple">
      <div className="nh-couple">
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
      </div>
    </section>
  );
}
