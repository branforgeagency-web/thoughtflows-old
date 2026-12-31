import React, { useContext, useEffect, useRef, useState } from 'react';
import './NewYearHeroDecor.css';
import { PopupContext } from '../context/PopupContext';
import HangingOfferTag from './HangingOfferTag';
import stillWide from '../images/newyear/fireworks-still-wide.webp';
import stillTall from '../images/newyear/fireworks-still-tall.webp';

/* =========================================================================
   New Year 2027 midnight fireworks show for the HOMEPAGE HERO.

   - The shells, smoke, crackers and "HAPPY NEW YEAR 2027" are drawn by
     newYearFireworks.js on a transparent canvas over the hero video. It loads
     after the page has rendered, so it never delays the first paint.
   - Devices without WebGL2 get a still photo of the same show.
   - prefers-reduced-motion gets one fixed frame.
   - Pauses off screen, in a hidden tab, behind the enquiry popup, or when
     the visitor presses the pause button.

   Set SHOW_NEWYEAR_DECOR to false after the season to remove it all.
   ========================================================================= */
export const SHOW_NEWYEAR_DECOR = true;

const NewYearHeroDecor = () => {
  const popup = useContext(PopupContext);
  const popupOpen = Boolean(popup && popup.isOpen);
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const syncRef = useRef(() => {});
  const holdRef = useRef(false);
  const [status, setStatus] = useState('loading'); // loading | live | still
  const [userPaused, setUserPaused] = useState(false);

  holdRef.current = userPaused || popupOpen;

  useEffect(() => { syncRef.current(); }, [userPaused, popupOpen]);

  useEffect(() => {
    if (!SHOW_NEWYEAR_DECOR) return undefined;
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    // scripts/prerender.js runs this in jsdom: ship only the plain hero
    if (/jsdom/i.test(navigator.userAgent)) return undefined;
    if (typeof window.WebGL2RenderingContext === 'undefined') {
      setStatus('still');
      return undefined;
    }

    const reduced = Boolean(window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const cleanups = [];
    let cancelled = false;
    let show = null;
    let inView = true;

    // Areas the shells must stay out of: the offer tag and the franchise badge
    const getAvoidRects = () => {
      const w = root.clientWidth;
      const host = root.getBoundingClientRect();
      const rects = [{ x: w - (w < 700 ? 110 : 190), y: 0, w: 200, h: w < 700 ? 130 : 230 }];
      const card = root.parentElement && root.parentElement.querySelector('.tfo-card');
      if (card) {
        const r = card.getBoundingClientRect();
        rects.push({ x: r.left - host.left - 14, y: 0, w: r.width + 28, h: r.bottom - host.top + 14 });
      }
      return rects;
    };

    const boot = async () => {
      try {
        const [{ default: createFireworks }] = await Promise.all([
          import(/* webpackChunkName: "new-year-fireworks" */ './newYearFireworks'),
          // the letters are traced from this font; don't wait long for it
          document.fonts && document.fonts.load
            ? Promise.race([
              document.fonts.load('700 40px "Plus Jakarta Sans"').catch(() => {}),
              new Promise((r) => { setTimeout(r, 900); }),
            ])
            : null,
        ]);
        if (cancelled) return;
        show = createFireworks({
          canvas,
          getAvoidRects,
          onReady: () => { if (!cancelled) setStatus('live'); },
          onLost: () => { if (!cancelled) setStatus('still'); },
        });
      } catch (e) {
        show = null;
      }
      if (cancelled) { if (show) show.destroy(); return; }
      if (!show) { setStatus('still'); return; }

      if (reduced) {
        const paint = () => { if (!cancelled) show.renderStill(); };
        paint();
        if (typeof ResizeObserver !== 'undefined') {
          const ro = new ResizeObserver(() => { show.resize(); paint(); });
          ro.observe(root);
          cleanups.push(() => ro.disconnect());
        }
        return;
      }

      const sync = () => {
        if (inView && !document.hidden && !holdRef.current) show.start();
        else show.stop();
      };
      syncRef.current = sync;

      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => show.resize());
        ro.observe(root);
        cleanups.push(() => ro.disconnect());
      } else {
        const onResize = () => show.resize();
        window.addEventListener('resize', onResize);
        cleanups.push(() => window.removeEventListener('resize', onResize));
      }
      if (typeof IntersectionObserver !== 'undefined') {
        const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
        io.observe(root);
        cleanups.push(() => io.disconnect());
      }
      document.addEventListener('visibilitychange', sync);
      cleanups.push(() => document.removeEventListener('visibilitychange', sync));
      sync();
    };

    boot();

    return () => {
      cancelled = true;
      syncRef.current = () => {};
      cleanups.forEach((fn) => fn());
      if (show) show.destroy();
    };
  }, []);

  if (!SHOW_NEWYEAR_DECOR) return null;

  return (
    <>
      {/* Draggable ₹2,027 New Year offer tag (outside the aria-hidden layer so it stays interactive) */}
      <HangingOfferTag />

      <div ref={rootRef} className={`tf-ny is-${status}`} aria-hidden="true">
        {status === 'still' && (
          <picture>
            <source media="(max-width: 699.98px)" srcSet={stillTall} />
            <img className="tf-ny-still" src={stillWide} alt="" />
          </picture>
        )}
        <canvas ref={canvasRef} className="tf-ny-canvas" />
      </div>

      {status === 'live' && (
        <button
          type="button"
          className="tf-ny-toggle"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? 'Play the fireworks animation' : 'Pause the fireworks animation'}
          title={userPaused ? 'Play fireworks' : 'Pause fireworks'}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
            {userPaused
              ? <path d="M4.5 2.6v10.8L13 8z" />
              : <path d="M4 3h2.8v10H4zM9.2 3H12v10H9.2z" />}
          </svg>
        </button>
      )}
    </>
  );
};

export default NewYearHeroDecor;
