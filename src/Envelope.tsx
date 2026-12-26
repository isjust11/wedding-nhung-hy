'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { NH } from './assets';
import { useNhungHy } from './context';
import { text } from './fields';

export default function Envelope({
  open,
  opening,
  onOpen,
}: {
  open: boolean;
  opening: boolean;
  onOpen: () => void;
}) {
  const { data, t, guestName, groom, bride } = useNhungHy();

  return (
    <AnimatePresence>
      {!open ? (
        <motion.div
          key="nh-gate"
          className={`nh-gate nh-velvet${opening ? ' is-opening' : ''}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
        >
          <div className="nh-gate__panel">
            <img className="nh-gate__cloud nh-gate__cloud--l" src={NH.cloud} alt="" aria-hidden="true" />
            <img className="nh-gate__cloud nh-gate__cloud--r" src={NH.cloud} alt="" aria-hidden="true" />

            <div className="nh-gate__lanterns" aria-hidden="true">
              <img className="nh-gate__lantern-img" src={NH.lantern} alt="" />
              <img className="nh-gate__lantern-img nh-gate__lantern-img--r" src={NH.lantern} alt="" />
            </div>

            <p className="nh-hy nh-gate__hy" aria-hidden="true">
              囍
            </p>
            <p className="nh-gate__title" data-slot="envelopeTitle">{text(data.envelopeTitle) || t.songHy}</p>
            <p className="nh-gate__pair">
              {groom} <span>&amp;</span> {bride}
            </p>
            {text(data.eventDateDisplay) && (
              <p className="nh-gate__date">{text(data.eventDateDisplay)}</p>
            )}

            <button type="button" className="nh-gate__envelope" onClick={onOpen} aria-label={t.openEnvelope}>
              <img className="nh-gate__env-img" src={opening ? NH.envelopeOpen : NH.envelopeClosed} alt="" />
              <img className="nh-gate__roses" src={NH.roses} alt="" aria-hidden="true" />
            </button>

            {guestName && <p className="nh-gate__dear">{t.dear} {guestName}</p>}
            <button type="button" className="nh-gate__cta" onClick={onOpen}>
              {t.openInvite}
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
