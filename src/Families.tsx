'use client';

import { NH } from './assets';
import { fieldStyle, isFieldVisible, list, text } from './fields';
import { useNhungHy } from './context';

export default function Families() {
  const { data, t } = useNhungHy();
  const welcome = list<string>(data.welcomeLines).filter(Boolean);
  const groomFather = text(data.groomFather);
  const groomMother = text(data.groomMother);
  const brideFather = text(data.brideFather);
  const brideMother = text(data.brideMother);
  if (!groomFather && !groomMother && !brideFather && !brideMother) return null;

  return (
    <section className="nh-section nh-section--paper" id="nh-families" aria-labelledby="nh-families-title">
      <img className="nh-decor-cloud nh-decor-cloud--l" src={NH.cloud} alt="" aria-hidden="true" />
      <img className="nh-decor-cloud nh-decor-cloud--r" src={NH.cloud} alt="" aria-hidden="true" />
      <p className="nh-kicker">{t.families}</p>
      <h2 id="nh-families-title" className="nh-title nh-title--paper">
        {t.families}
      </h2>
      {welcome.length ? (
        <div className="nh-lead nh-lead--stack" data-slot="welcomeLines">
          {welcome.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      ) : (
        <p className="nh-lead">{t.familiesLead}</p>
      )}
      <div className="nh-families">
        {isFieldVisible(data.groomFather) || isFieldVisible(data.groomMother) ? (
          <div className="nh-seal">
            <p className="nh-seal__label">{t.groomSide}</p>
            <p className="nh-seal__name" data-slot="groomFather" style={fieldStyle(data.groomFather)}>
              {groomFather}
            </p>
            <p className="nh-seal__name" data-slot="groomMother" style={fieldStyle(data.groomMother)}>
              {groomMother}
            </p>
            {text(data.groomAddress) ? (
              <p className="nh-seal__addr" data-slot="groomAddress" style={fieldStyle(data.groomAddress)}>
                {text(data.groomAddress)}
              </p>
            ) : null}
          </div>
        ) : null}
        {isFieldVisible(data.brideFather) || isFieldVisible(data.brideMother) ? (
          <div className="nh-seal">
            <p className="nh-seal__label">{t.brideSide}</p>
            <p className="nh-seal__name" data-slot="brideFather" style={fieldStyle(data.brideFather)}>
              {brideFather}
            </p>
            <p className="nh-seal__name" data-slot="brideMother" style={fieldStyle(data.brideMother)}>
              {brideMother}
            </p>
            {text(data.brideAddress) ? (
              <p className="nh-seal__addr" data-slot="brideAddress" style={fieldStyle(data.brideAddress)}>
                {text(data.brideAddress)}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
