import React, { useContext, useEffect, useRef } from 'react';
import './NewYearHeroDecor.css';
import { PopupContext } from '../context/PopupContext';
import HangingOfferTag from './HangingOfferTag';

/* =========================================================================
   New Year 2027 greeting for the HOMEPAGE HERO: gold-foil lettering over the
   hero video, plus the hanging offer tag.

   - "Happy New Year" is revealed by a sweep of light, then the digits rise.
   - A foil shine crosses the digits every few seconds, with small lens glints.
   - Fine gold dust drifts around the lettering (small canvas, no images).
   - Everything pauses off screen, in a hidden tab and behind the enquiry
     popup, and is still for visitors who prefer reduced motion.

   Set SHOW_NEWYEAR_DECOR to false after the season to remove it all.
   ========================================================================= */
export const SHOW_NEWYEAR_DECOR = true;

/* One soft, round mote of gold, drawn once and reused for every particle */
const makeMote = () => {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255, 246, 220, 1)');
  r.addColorStop(0.22, 'rgba(244, 212, 142, 0.85)');
  r.addColorStop(0.55, 'rgba(214, 168, 92, 0.22)');
  r.addColorStop(1, 'rgba(214, 168, 92, 0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return c;
};

const startGoldDust = (canvas, root, isHeld) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const mote = makeMote();
  let w = 0;
  let h = 0;
  let motes = [];
  let raf = 0;
  let last = 0;
  let time = 0;
  let inView = true;

  const spawn = (m, anywhere) => {
    const depth = Math.random();               // 0 far and tiny, 1 near and soft
    m.x = Math.random() * w;
    m.y = anywhere ? Math.random() * h : h + 12;
    m.r = 1.9 + depth ** 4 * 9;
    m.a = depth > 0.82 ? 0.34 + Math.random() * 0.2 : 0.6 + Math.random() * 0.4;
    m.vy = -(7 + depth * 15);
    m.vx = 3 + Math.random() * 7;
    m.sway = 5 + Math.random() * 13;
    m.f = 0.25 + Math.random() * 0.5;
    m.tw = 0.7 + Math.random() * 1.7;
    m.p = Math.random() * 6.28;
    return m;
  };

  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(150, Math.max(60, (w * h) / 2900)));
    motes = Array.from({ length: n }, () => spawn({}, true));
  };

  const tick = (now) => {
    raf = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    time += dt;
    const fadeIn = Math.min(1, Math.max(0, (time - 0.8) / 2.2));
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    motes.forEach((m) => {
      m.y += m.vy * dt;
      m.x += m.vx * dt;
      if (m.y < -12 || m.x > w + 20) spawn(m, false);
      const x = m.x + Math.sin(time * m.f + m.p) * m.sway;
      const edge = Math.min(1, m.y / (h * 0.3), (h - m.y) / 30, (w - x) / (w * 0.3));
      const a = m.a * fadeIn * Math.max(0, edge) * (0.65 + 0.35 * Math.sin(time * m.tw + m.p * 3));
      if (a < 0.01) return;
      ctx.globalAlpha = a;
      const d = m.r * 4;
      ctx.drawImage(mote, x - d / 2, m.y - d / 2, d, d);
    });
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  };

  const sync = () => {
    const run = inView && !document.hidden && !isHeld();
    root.classList.toggle('is-paused', !run);
    if (run && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', sync);
  let io;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    io.observe(root);
  }
  sync();

  return {
    sync,
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
    },
  };
};

const NewYearHeroDecor = () => {
  const popup = useContext(PopupContext);
  const popupOpen = Boolean(popup && popup.isOpen);
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const dustRef = useRef(null);
  const heldRef = useRef(popupOpen);
  heldRef.current = popupOpen;

  useEffect(() => { if (dustRef.current) dustRef.current.sync(); }, [popupOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || /jsdom/i.test(navigator.userAgent)) return undefined; // prerender
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    dustRef.current = startGoldDust(canvas, rootRef.current, () => heldRef.current);
    return () => {
      if (dustRef.current) dustRef.current.destroy();
      dustRef.current = null;
    };
  }, []);

  if (!SHOW_NEWYEAR_DECOR) return null;

  return (
    <>
      <HangingOfferTag />
      <div className="tf-ny" ref={rootRef}>
        <canvas className="tf-ny-dust" ref={canvasRef} aria-hidden="true" />
        <p className="visually-hidden">Happy New Year 2027</p>
        <div className="tf-ny-text" aria-hidden="true">
          <span className="tf-ny-halo" />
          <span className="tf-ny-line">Happy New Year</span>
          <span className="tf-ny-year">
            {['2', '0', '2', '7'].map((d, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <span className="tf-ny-digit" style={{ '--i': i }} key={i}>
                <span className="tf-ny-foil">{d}</span>
              </span>
            ))}
            <i className="tf-ny-glint tf-ny-glint--1" />
            <i className="tf-ny-glint tf-ny-glint--2" />
            <i className="tf-ny-glint tf-ny-glint--3" />
          </span>
        </div>
      </div>
    </>
  );
};

export default NewYearHeroDecor;
