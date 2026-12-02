'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { NH } from './assets';
import { useNhungHy } from './context';

function HeartMark() {
  return (
    <span className="nh-gate__heart" aria-hidden="true">
      <span className="nh-gate__heart-aura nh-gate__heart-aura--1" />
      <span className="nh-gate__heart-aura nh-gate__heart-aura--2" />
      <span className="nh-gate__heart-aura nh-gate__heart-aura--3" />
      <span className="nh-gate__heart-pulse">
        <svg className="nh-gate__heart-icon" viewBox="0 0 32 32" focusable="false">
          <defs>
            <linearGradient id="nhGateHeartFill" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F6E2A8" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#C45C6A" />
            </linearGradient>
          </defs>
          <path
            fill="url(#nhGateHeartFill)"
            d="M16 28.2C16 28.2 3.5 19.4 3.5 11.6 3.5 7.4 6.7 4.5 10.6 4.5c2.2 0 4.2 1.1 5.4 2.8 1.2-1.7 3.2-2.8 5.4-2.8 3.9 0 7.1 2.9 7.1 7.1 0 7.8-12.5 16.6-12.5 16.6z"
          />
        </svg>
      </span>
    </span>
  );
}

export default function Envelope({
  open,
  opening,
  onOpen,
}: {
  open: boolean;
  opening: boolean;
  onOpen: () => void;
}) {
  const { t, guestName, groom, bride } = useNhungHy();
  const shortGroom = groom.split(/\s+/).slice(-2).join(' ') || groom;
  const shortBride = bride.split(/\s+/).slice(-2).join(' ') || bride;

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

            <img className="nh-gate__hy" src={NH.hy} alt="" aria-hidden="true" />
            <p className="nh-gate__title">{t.songHy}</p>
            
            <div className="nh-gate__couple">
              <p className="nh-gate__name">{shortGroom}</p>
              <HeartMark />
              <p className="nh-gate__name">{shortBride}</p>
            </div>

           

            {guestName ? (
              <>
                <div className="nh-gate__divider" aria-hidden="true">
                  <span className="nh-gate__divider-line" />
                  <span className="nh-gate__divider-dot" />
                  <span className="nh-gate__divider-line" />
                </div>
                <p className="nh-gate__dear">
                  {t.dear} : {guestName}
                </p>
              </>
            ) : null}

            <button type="button" className="nh-gate__envelope" onClick={onOpen} aria-label={t.openEnvelope}>
              <img className="nh-gate__env-img" src={opening ? NH.envelopeOpen : NH.envelopeClosed} alt="" />
              <img className="nh-gate__roses" src={NH.roses} alt="" aria-hidden="true" />
            </button>

            <button type="button" className="nh-gate__cta" onClick={onOpen}>
              {t.openInvite}
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
