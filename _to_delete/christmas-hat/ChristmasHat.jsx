import React from 'react';
import './ChristmasHat.css';
import santaHat from './images/santa-hat.webp';

/* =========================================================================
   Santa hat that sits on the top-left corner of the navbar pill (desktop).
   Purely decorative. To remove after the season, set SHOW_CHRISTMAS_HAT to
   false (or delete <ChristmasHat /> from Header.js).
   ========================================================================= */
export const SHOW_CHRISTMAS_HAT = true;

const ChristmasHat = () => {
  if (!SHOW_CHRISTMAS_HAT) return null;
  return (
    <span className="tf-xmas-hat" aria-hidden="true">
      <img src={santaHat} alt="" width="300" height="212" draggable="false" decoding="async" />
    </span>
  );
};

export default ChristmasHat;
