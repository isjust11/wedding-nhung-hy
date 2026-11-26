'use client';

import { fieldStyle, text } from './fields';
import { useNhungHy } from './context';

export default function Footer() {
  const { data, groom, bride } = useNhungHy();
  const message =
    text(data.footerMessage) || 'Sự hiện diện của bạn là niềm vinh hạnh của gia đình chúng tôi';
  const credit = text(data.footerCredit);
  const shortGroom = groom.split(/\s+/).slice(-2).join(' ') || groom;
  const shortBride = bride.split(/\s+/).slice(-2).join(' ') || bride;

  return (
    <footer className="nh-footer nh-velvet">
      <p className="nh-footer__msg" data-slot="footerMessage" style={fieldStyle(data.footerMessage)}>
        {message}
      </p>
      <p className="nh-footer__names">
        {shortGroom} · {shortBride}
      </p>
      {credit ? (
        <p className="nh-footer__credit" data-slot="footerCredit" style={fieldStyle(data.footerCredit)}>
          {credit}
        </p>
      ) : null}
    </footer>
  );
}
