import React, { useEffect, useMemo, useRef } from 'react';
import './ChristmasHeroDecor.css';
import christmasTree from '../images/christmas-tree-brand.webp';

/* =========================================================================
   Christmas / winter decoration layer for the HOMEPAGE HERO ONLY.
   Rendered inside .cinematic-hero-wrapper > .hero-underlayer, between the
   dark gradient overlay (z 2) and the footer row (z 10). Purely decorative:
   aria-hidden, pointer-events: none, no content changes.
   To switch the theme off after the season, remove <ChristmasHeroDecor />
   from CinematicHero.jsx (or set SHOW_CHRISTMAS_DECOR to false).
   ========================================================================= */
export const SHOW_CHRISTMAS_DECOR = true;

/* Small deterministic PRNG so the decoration looks identical on every render */
const prng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const r1 = (n) => Math.round(n * 10) / 10;

/* ---------- Snowflakes ---------- */
const buildFlakes = (count) => {
  const rand = prng(1225);
  return Array.from({ length: count }, (_, i) => {
    const depth = rand(); // 0 = far, 1 = near
    const size = r1(2.2 + Math.pow(depth, 1.6) * 5.8);
    const fall = r1(19 - depth * 9 + rand() * 4); // near flakes fall faster
    // every third flake is a six-armed ice crystal; crystals are larger,
    // drift a little slower and slowly spin
    const crystal = i % 3 === 0;
    const crystalSize = r1(6 + depth * 6);
    return {
      id: i,
      left: r1(rand() * 100),
      size: crystal ? crystalSize : size,
      opacity: r1(crystal ? 0.6 + depth * 0.35 : 0.5 + depth * 0.45),
      crystal,
      spin: r1(7 + rand() * 9),
      spinDir: rand() > 0.5 ? 'normal' : 'reverse',
      fall: crystal ? r1(fall * 1.25) : fall,
      delay: r1(-rand() * fall),
      drift: Math.round(10 + rand() * 38),
      sway: r1(3 + rand() * 4),
      swayDelay: r1(-rand() * 6),
      soft: depth > 0.82,
    };
  });
};

/* ---------- Main decoration layer ---------- */
const ChristmasHeroDecor = () => {
  const rootRef = useRef(null);
  const flakes = useMemo(() => buildFlakes(60), []);

  // Pause all decoration animations while the hero is scrolled out of view
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle('is-paused', !entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!SHOW_CHRISTMAS_DECOR) return null;

  return (
    <div ref={rootRef} className="tf-xmas" aria-hidden="true">
      {/* Soft winter atmosphere */}
      <div className="tf-xmas-frost" />
      <div className="tf-xmas-glow tf-xmas-glow--left" />
      <div className="tf-xmas-glow tf-xmas-glow--right" />

      {/* Distant powder snow (single GPU-translated layer) */}
      <div className="tf-xmas-powder" />

      {/* Decorated Christmas tree — bottom-left corner */}
      <div className="tf-xmas-tree">
        <div className="tf-xmas-tree__frost" />
        <div className="tf-xmas-tree__glow" />
        {/* Snowbank behind the tree */}
        <svg className="tf-xmas-tree__bank" viewBox="0 0 600 220" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="tfx-bank-back" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#eef5fb" />
              <stop offset="100%" stopColor="#b9cde0" />
            </linearGradient>
            <linearGradient id="tfx-bank-front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#e6eff8" />
              <stop offset="100%" stopColor="#c9d9e8" />
            </linearGradient>
          </defs>
          <path d="M0 6 C50 0 100 14 160 34 C230 58 290 84 350 112 C430 150 510 188 600 220 L0 220Z" fill="url(#tfx-bank-back)" opacity="0.8" />
          <path d="M0 70 C70 62 140 86 210 104 C290 126 360 146 430 172 C480 192 530 208 580 220 L0 220Z" fill="url(#tfx-bank-front)" />
          <path d="M0 70 C70 62 140 86 210 104 C290 126 360 146 430 172 C480 192 530 208 580 220" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.9" />
          <g fill="#ffffff" opacity="0.9">
            <circle cx="60" cy="118" r="1.6" /><circle cx="140" cy="132" r="1.3" /><circle cx="230" cy="150" r="1.7" />
            <circle cx="310" cy="164" r="1.2" /><circle cx="95" cy="170" r="1.4" /><circle cx="200" cy="190" r="1.2" />
          </g>
        </svg>
        <img src={christmasTree} alt="" className="tf-xmas-tree__img" draggable="false" loading="eager" decoding="async" />
        {/* Small drift in front of the trunk so the tree sits in the snow */}
        <svg className="tf-xmas-tree__drift" viewBox="0 0 300 60" preserveAspectRatio="none" focusable="false">
          <path d="M0 22 C40 10 80 18 120 26 C170 34 220 30 260 42 C280 48 292 54 300 60 L0 60Z" fill="url(#tfx-bank-front)" />
          <path d="M0 22 C40 10 80 18 120 26 C170 34 220 30 260 42 C280 48 292 54 300 60" fill="none" stroke="#ffffff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* Falling snow */}
      <div className="tf-xmas-snow">
        {flakes.map((f) => (
          <span
            key={f.id}
            className={`tf-xmas-flake${f.crystal ? ' is-crystal' : f.soft ? ' is-soft' : ''}`}
            style={{
              left: `${f.left}%`,
              '--tfx-fall': `${f.fall}s`,
              '--tfx-delay': `${f.delay}s`,
            }}
          >
            <span
              className="tf-xmas-flake__inner"
              style={{
                width: `${f.size}px`,
                height: `${f.size}px`,
                opacity: f.opacity,
                '--tfx-drift': `${f.drift}px`,
                '--tfx-sway': `${f.sway}s`,
                '--tfx-sway-delay': `${f.swayDelay}s`,
                '--tfx-spin': `${f.spin}s`,
                '--tfx-spin-dir': f.spinDir,
              }}
            >
              {f.crystal && <i className="tf-xmas-crystal" />}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default ChristmasHeroDecor;
