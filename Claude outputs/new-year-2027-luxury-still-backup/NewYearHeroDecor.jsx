import React from 'react';
import './NewYearHeroDecor.css';
import HangingOfferTag from './HangingOfferTag';

/* =========================================================================
   New Year 2027 greeting for the HOMEPAGE HERO: gold-foil lettering over the
   hero video, plus the hanging offer tag. Plain HTML and CSS, no images.

   Set SHOW_NEWYEAR_DECOR to false after the season to remove it all.
   ========================================================================= */
export const SHOW_NEWYEAR_DECOR = true;

const NewYearHeroDecor = () => {
  if (!SHOW_NEWYEAR_DECOR) return null;

  return (
    <>
      <HangingOfferTag />
      <p className="tf-ny">
        <span className="tf-ny-line">Happy New Year</span>{' '}
        <span className="tf-ny-year">2027</span>
      </p>
    </>
  );
};

export default NewYearHeroDecor;
