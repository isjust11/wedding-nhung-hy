'use client';

import { useState } from 'react';
import { list, text, type GiftItem } from './fields';
import { useNhungHy } from './context';

function CopyButton({ value, label, done }: { value: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value.replace(/\s+/g, ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" className="nh-copy" onClick={copy}>
      {copied ? done : label}
    </button>
  );
}

export default function Gifts() {
  const { data, t } = useNhungHy();
  const gifts = list<GiftItem>(data.gifts).filter((g) => text(g.accountNumber));
  const [open, setOpen] = useState(false);
  if (!gifts.length) return null;

  return (
    <section className="nh-section nh-velvet" id="nh-gifts" aria-labelledby="nh-gifts-title">
      <p className="nh-kicker">{t.gifts}</p>
      <h2 id="nh-gifts-title" className="nh-title">
        {t.gifts}
      </h2>
      <p className="nh-lead">{t.giftsLead}</p>
      <button type="button" className="nh-gift__btn" onClick={() => setOpen(true)} aria-expanded={open}>
        <span className="nh-gift__env" aria-hidden="true">
          <span className="nh-gift__env-body" />
          <span className="nh-gift__env-flap" />
        </span>
        <span className="nh-gift__hint">{t.openGift}</span>
      </button>

      {open ? (
        <div className="nh-sheet" role="dialog" aria-modal="true" aria-label={t.gifts}>
          <div className="nh-sheet__panel" style={{ position: 'relative' }}>
            <button type="button" className="nh-sheet__close" onClick={() => setOpen(false)} aria-label="×">
              ×
            </button>
            <h2 className="nh-sheet__title">{t.gifts}</h2>
            <div className="nh-gift__list" data-slot="gifts">
              {gifts.map((g, i) => {
                const qr = text(g.qrImage);
                const account = text(g.accountNumber);
                return (
                  <div className="nh-gift__card" key={i}>
                    {qr ? <img className="nh-gift__qr" src={qr} alt="" loading="lazy" /> : null}
                    <p className="nh-gift__bank">{text(g.bank)}</p>
                    <p className="nh-gift__account">{account}</p>
                    <p className="nh-gift__owner">{text(g.owner)}</p>
                    <CopyButton value={account} label={t.copy} done={t.copied} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
