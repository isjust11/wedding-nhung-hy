'use client';

import { NH } from './assets';

/** Soft visual pause between major story blocks. */
export default function SectionBreak() {
  return (
    <div className="nh-break" aria-hidden="true">
      <span className="nh-break__line" />
      <img className="nh-break__hy" src={NH.hy} alt="" />
      <span className="nh-break__line" />
    </div>
  );
}
