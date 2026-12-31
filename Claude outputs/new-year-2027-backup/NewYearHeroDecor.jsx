import React, { useEffect, useMemo, useRef, useState } from 'react';
import './NewYearHeroDecor.css';
import HangingOfferTag from './HangingOfferTag';

/* =========================================================================
   New Year 2027 celebration layer for the HOMEPAGE HERO.
   Rendered inside .cinematic-hero-wrapper > .hero-underlayer, between the
   dark gradient overlay (z 2) and the footer row (z 10).

   Features:
   - Realistic physics-driven fireworks, crackling willows, and ground
     crackers rendered on a high-DPI <canvas> with additive glow.
   - Sky-text fireworks that burst and form "HAPPY NEW YEAR 2027" in
     luminous golden sparks in the upper-center sky.
   - Golden ambient bokeh, festive corner lighting, and twinkling stars.
   - Respects prefers-reduced-motion, pauses offscreen/hidden, and includes
     an accessible pause/play toggle.
   ========================================================================= */
export const SHOW_NEWYEAR_DECOR = true;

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

const buildSparkles = (count) => {
  const rand = prng(2027);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: r1(4 + rand() * 92),
    top: r1(8 + rand() * 52),
    size: r1(5 + rand() * 9),
    dur: r1(2.2 + rand() * 2.8),
    delay: r1(-rand() * 5),
  }));
};

/* Curated New Year 2027 celebratory palettes (HSL) */
const PALETTES = [
  [45, 96, 68],   // Champagne gold
  [38, 100, 60],  // Warm amber gold
  [50, 100, 78],  // Pale starlight gold
  [350, 88, 66],  // Festive rose-ruby
  [18, 95, 65],   // Copper-orange cracker
  [192, 85, 68],  // Celebration sapphire-cyan
  [280, 75, 72],  // Royal violet shimmer
];

/* Sample pixel coordinates for "HAPPY NEW YEAR" + "2027" */
const sampleSkyTextPoints = (width, height) => {
  if (width < 200 || height < 200) return [];
  const off = document.createElement('canvas');
  off.width = Math.round(width);
  off.height = Math.round(height);
  const octx = off.getContext('2d');
  if (!octx) return [];

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const line1Size = Math.round(
    isMobile ? Math.max(20, width * 0.068) : isTablet ? Math.min(44, width * 0.048) : Math.min(54, width * 0.038)
  );
  const line2Size = Math.round(line1Size * 1.48);

  const centerX = width * 0.5;
  const centerY = height * (isMobile ? 0.34 : 0.32);
  const line1Y = centerY - line2Size * 0.42;
  const line2Y = centerY + line2Size * 0.52;

  octx.clearRect(0, 0, off.width, off.height);
  octx.fillStyle = '#ffffff';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';

  octx.font = `800 ${line1Size}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", sans-serif`;
  octx.fillText('HAPPY NEW YEAR', centerX, line1Y);

  octx.font = `900 ${line2Size}px "Plus Jakarta Sans", "Montserrat", "Segoe UI", sans-serif`;
  octx.fillText('2027', centerX, line2Y);

  const imgData = octx.getImageData(0, 0, off.width, off.height).data;
  const step = isMobile ? 3 : 4;
  const pts = [];

  for (let y = 0; y < off.height; y += step) {
    for (let x = 0; x < off.width; x += step) {
      const alpha = imgData[(y * off.width + x) * 4 + 3];
      if (alpha > 128) {
        pts.push({
          x,
          y,
          isYear: y > centerY - line2Size * 0.08,
        });
      }
    }
  }

  // Cap max points so rendering stays silky 60fps on every device
  const maxPts = isMobile ? 420 : 680;
  if (pts.length > maxPts) {
    const stride = pts.length / maxPts;
    const sampled = [];
    for (let i = 0; i < maxPts; i += 1) {
      sampled.push(pts[Math.floor(i * stride)]);
    }
    return sampled;
  }
  return pts;
};

const NewYearHeroDecor = () => {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const [userPaused, setUserPaused] = useState(false);
  const userPausedRef = useRef(false);
  const sparkles = useMemo(() => buildSparkles(26), []);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    if (!SHOW_NEWYEAR_DECOR) return undefined;
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = root.clientWidth || window.innerWidth;
    let height = root.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let textPoints = [];

    const rockets = [];
    const sparks = [];
    const textParticles = [];

    const drawStaticReducedScene = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < textPoints.length; i += 1) {
        const pt = textPoints[i];
        const r = pt.isYear ? 2.1 : 1.5;
        ctx.fillStyle = pt.isYear
          ? 'rgba(255, 224, 130, 0.92)'
          : 'rgba(255, 244, 200, 0.85)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const resize = () => {
      width = root.clientWidth || window.innerWidth;
      height = root.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      textPoints = sampleSkyTextPoints(width, height);
      if (reducedMotion) {
        drawStaticReducedScene();
      }
    };

    resize();

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(root);
    } else {
      window.addEventListener('resize', resize);
    }

    if (reducedMotion) {
      return () => {
        if (ro) ro.disconnect();
        else window.removeEventListener('resize', resize);
      };
    }

    const spawnSpark = (x, y, vx, vy, hsl, opts = {}) => {
      sparks.push({
        x,
        y,
        px: x,
        py: y,
        vx,
        vy,
        h: hsl[0],
        s: hsl[1],
        l: hsl[2],
        alpha: 1,
        life: 0,
        maxLife: opts.maxLife ?? (0.9 + Math.random() * 0.8),
        gravity: opts.gravity ?? 125,
        drag: opts.drag ?? 0.965,
        size: opts.size ?? (1.4 + Math.random() * 1.6),
        twinkle: opts.twinkle ?? false,
        crackle: opts.crackle ?? false,
        crackled: false,
      });
    };

    const detonateRocket = (r) => {
      const [h, s, l] = r.color;
      const secondary = PALETTES[Math.floor(Math.random() * PALETTES.length)];

      if (r.kind === 'willow') {
        const count = 68;
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const speed = 75 + Math.random() * 145;
          spawnSpark(r.x, r.y, Math.cos(angle) * speed, Math.sin(angle) * speed, [44, 98, 70], {
            maxLife: 1.5 + Math.random() * 0.7,
            gravity: 165,
            drag: 0.972,
            size: 1.8,
            crackle: i % 3 === 0,
          });
        }
      } else if (r.kind === 'ring') {
        const count = 56;
        const baseSpeed = 135 + Math.random() * 45;
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count;
          spawnSpark(r.x, r.y, Math.cos(angle) * baseSpeed, Math.sin(angle) * baseSpeed, [h, s, l], {
            maxLife: 1.1 + Math.random() * 0.35,
            gravity: 95,
            drag: 0.96,
            size: 1.9,
            twinkle: true,
          });
        }
        // Inner core burst
        for (let i = 0; i < 28; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 40 + Math.random() * 55;
          spawnSpark(r.x, r.y, Math.cos(angle) * speed, Math.sin(angle) * speed, secondary, {
            maxLife: 0.85 + Math.random() * 0.3,
            gravity: 100,
            drag: 0.955,
            size: 1.5,
          });
        }
      } else {
        // Classic chrysanthemum / peony
        const count = 78;
        for (let i = 0; i < count; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 50 + Math.random() * 175;
          const col = i % 4 === 0 ? secondary : [h, s, l];
          spawnSpark(r.x, r.y, Math.cos(angle) * speed, Math.sin(angle) * speed, col, {
            maxLife: 1.0 + Math.random() * 0.65,
            gravity: 118,
            drag: 0.962,
            size: 1.4 + Math.random() * 1.4,
            twinkle: Math.random() > 0.45,
          });
        }
      }
    };

    const launchSkyTextShow = () => {
      if (!textPoints.length) return;
      const originX = width * 0.5;
      const originY = height * (width < 640 ? 0.34 : 0.32);

      // Launch 2 bright golden rockets that converge and burst into "HAPPY NEW YEAR 2027"
      rockets.push({
        x: width * 0.38,
        y: height + 10,
        px: width * 0.38,
        py: height + 10,
        vx: (originX - width * 0.38) * 0.95,
        vy: -(height - originY) * 1.18,
        targetY: originY,
        color: [46, 100, 74],
        kind: 'text-herald',
        onExplode: () => {
          textParticles.length = 0;
          for (let i = 0; i < textPoints.length; i += 1) {
            const pt = textPoints[i];
            const jitterX = (Math.random() - 0.5) * 1.2;
            const jitterY = (Math.random() - 0.5) * 1.2;
            textParticles.push({
              x: originX + (Math.random() - 0.5) * 28,
              y: originY + (Math.random() - 0.5) * 28,
              px: originX,
              py: originY,
              tx: pt.x + jitterX,
              ty: pt.y + jitterY,
              vx: 0,
              vy: 0,
              isYear: pt.isYear,
              age: 0,
              maxAge: 6.2 + Math.random() * 0.8,
              phase: Math.random() * Math.PI * 2,
              hue: pt.isYear ? 44 + Math.random() * 10 : 40 + Math.random() * 14,
            });
          }
          // Accompanying celebratory golden flash sparks
          for (let i = 0; i < 42; i += 1) {
            const a = Math.random() * Math.PI * 2;
            const sp = 80 + Math.random() * 190;
            spawnSpark(originX, originY, Math.cos(a) * sp, Math.sin(a) * sp, [48, 100, 78], {
              maxLife: 1.0 + Math.random() * 0.5,
              gravity: 110,
              drag: 0.96,
              size: 1.7,
              twinkle: true,
            });
          }
        },
      });
    };

    const launchAmbientRocket = () => {
      // Keep ambient rockets mostly to left/right/upper sky so they frame the text
      const side = Math.random();
      const x =
        side < 0.42
          ? width * (0.12 + Math.random() * 0.24)
          : side < 0.84
          ? width * (0.64 + Math.random() * 0.24)
          : width * (0.28 + Math.random() * 0.44);

      const targetY = height * (0.14 + Math.random() * 0.34);
      const travel = height - targetY;
      const kinds = ['peony', 'willow', 'ring'];
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const color = PALETTES[Math.floor(Math.random() * PALETTES.length)];

      rockets.push({
        x,
        y: height + 8,
        px: x,
        py: height + 8,
        vx: (Math.random() - 0.5) * 75,
        vy: -Math.sqrt(2 * 240 * travel) * (0.95 + Math.random() * 0.1),
        targetY,
        color,
        kind,
      });
    };

    const spawnCrackerFountain = () => {
      const fromLeft = Math.random() > 0.5;
      const x = fromLeft ? width * (0.08 + Math.random() * 0.1) : width * (0.82 + Math.random() * 0.1);
      const y = height - 4;
      for (let i = 0; i < 18; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.65;
        const speed = 150 + Math.random() * 190;
        spawnSpark(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, [40, 100, 70], {
          maxLife: 0.65 + Math.random() * 0.45,
          gravity: 260,
          drag: 0.97,
          size: 1.4,
          crackle: i % 4 === 0,
        });
      }
    };

    let rocketTimer = 0.25;
    let textTimer = 0.55; // First "HAPPY NEW YEAR 2027" sky burst right after load
    let crackerTimer = 2.4;

    let raf = 0;
    let last = 0;
    let inView = true;

    const tick = (now) => {
      raf = 0;
      if (!inView || document.hidden || userPausedRef.current) return;

      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;

      // Clear with slight fade for smooth phosphor trails without darkening the video
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = 'lighter';

      rocketTimer -= dt;
      if (rocketTimer <= 0) {
        launchAmbientRocket();
        if (Math.random() > 0.6) launchAmbientRocket();
        rocketTimer = 0.85 + Math.random() * 1.1;
      }

      textTimer -= dt;
      if (textTimer <= 0) {
        launchSkyTextShow();
        textTimer = 9.5;
      }

      crackerTimer -= dt;
      if (crackerTimer <= 0) {
        spawnCrackerFountain();
        crackerTimer = 3.2 + Math.random() * 2.8;
      }

      // Update & draw rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.px = r.x;
        r.py = r.y;
        r.vy += 240 * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;

        // Trail ember
        if (Math.random() > 0.25) {
          spawnSpark(
            r.x,
            r.y,
            (Math.random() - 0.5) * 28,
            30 + Math.random() * 40,
            [42, 96, 68],
            { maxLife: 0.28 + Math.random() * 0.2, gravity: 140, drag: 0.94, size: 1.1 }
          );
        }

        ctx.strokeStyle = `hsla(${r.color[0]}, ${r.color[1]}%, 82%, 0.95)`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        if (r.vy >= -25 || r.y <= r.targetY) {
          if (r.onExplode) r.onExplode();
          else detonateRocket(r);
          rockets.splice(i, 1);
        }
      }

      // Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.px = sp.x;
        sp.py = sp.y;
        const dragPow = Math.pow(sp.drag, dt * 60);
        sp.vx *= dragPow;
        sp.vy = sp.vy * dragPow + sp.gravity * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;

        const t = sp.life / sp.maxLife;
        let alpha = Math.max(0, 1 - Math.pow(t, 1.7));
        if (sp.twinkle && t > 0.45) {
          alpha *= Math.sin(sp.life * 34) > 0 ? 1 : 0.25;
        }

        // Secondary cracker pop near end of life
        if (sp.crackle && !sp.crackled && t > 0.72) {
          sp.crackled = true;
          for (let c = 0; c < 4; c += 1) {
            const ca = Math.random() * Math.PI * 2;
            const cs = 30 + Math.random() * 55;
            spawnSpark(sp.x, sp.y, Math.cos(ca) * cs, Math.sin(ca) * cs, [48, 100, 82], {
              maxLife: 0.24 + Math.random() * 0.16,
              gravity: 160,
              drag: 0.92,
              size: 1.2,
            });
          }
        }

        ctx.strokeStyle = `hsla(${sp.h}, ${sp.s}%, ${sp.l}%, ${alpha.toFixed(3)})`;
        ctx.lineWidth = sp.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sp.px, sp.py);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();
      }

      // Update & draw "HAPPY NEW YEAR 2027" sky-text firework sparks
      for (let i = textParticles.length - 1; i >= 0; i -= 1) {
        const tp = textParticles[i];
        tp.age += dt;
        if (tp.age >= tp.maxAge) {
          textParticles.splice(i, 1);
          continue;
        }
        tp.px = tp.x;
        tp.py = tp.y;

        if (tp.age < 0.65) {
          // Burst outward & snap smoothly to letterform target
          const ease = 1 - Math.pow(0.015, dt);
          tp.x += (tp.tx - tp.x) * ease;
          tp.y += (tp.ty - tp.y) * ease;
        } else if (tp.age < 4.5) {
          // Gentle shimmering hold in the sky
          tp.x = tp.tx + Math.sin(tp.age * 4 + tp.phase) * 0.65;
          tp.y = tp.ty + Math.cos(tp.age * 3.2 + tp.phase) * 0.65;
          if (Math.random() < 0.014 * dt * 60) {
            spawnSpark(tp.x, tp.y, (Math.random() - 0.5) * 16, 15 + Math.random() * 28, [tp.hue, 100, 74], {
              maxLife: 0.45 + Math.random() * 0.35,
              gravity: 95,
              drag: 0.96,
              size: 1.0,
            });
          }
        } else {
          // Graceful ember drift & fade
          tp.vy += 42 * dt;
          tp.vx += (Math.random() - 0.5) * 18 * dt;
          tp.x += tp.vx * dt;
          tp.y += tp.vy * dt;
        }

        const fadeIn = Math.min(1, tp.age / 0.22);
        const fadeOut = tp.age > 4.5 ? Math.max(0, 1 - (tp.age - 4.5) / (tp.maxAge - 4.5)) : 1;
        const shimmer = 0.78 + 0.22 * Math.sin(tp.age * 9 + tp.phase);
        const alpha = fadeIn * fadeOut * shimmer;

        const radius = tp.isYear ? 2.15 : 1.55;
        ctx.fillStyle = `hsla(${tp.hue}, 100%, ${tp.isYear ? 76 : 82}%, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (tp.age < 0.65) {
          ctx.strokeStyle = `hsla(${tp.hue}, 100%, 72%, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = radius * 0.9;
          ctx.beginPath();
          ctx.moveTo(tp.px, tp.py);
          ctx.lineTo(tp.x, tp.y);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || !inView || document.hidden || userPausedRef.current) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    start();

    let io;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          root.classList.toggle('is-paused', !inView);
          if (inView) start();
        },
        { threshold: 0 }
      );
      io.observe(root);
    }

    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [userPaused]);

  if (!SHOW_NEWYEAR_DECOR) return null;

  return (
    <>
      {/* Draggable ₹2,027 New Year offer tag (outside aria-hidden layer so it stays interactive) */}
      <HangingOfferTag />

      <div
        ref={rootRef}
        className={`tf-ny${userPaused ? ' is-paused' : ''}`}
        aria-hidden="true"
      >
        {/* Midnight & champagne-gold festive atmosphere */}
        <div className="tf-ny-atmosphere" />
        <div className="tf-ny-glow tf-ny-glow--left" />
        <div className="tf-ny-glow tf-ny-glow--right" />
        <div className="tf-ny-horizon-glow" />

        {/* Twinkling golden stars & bokeh */}
        <div className="tf-ny-sky">
          {sparkles.map((s) => (
            <span
              key={s.id}
              className="tf-ny-sparkle"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--tfny-dur': `${s.dur}s`,
                '--tfny-delay': `${s.delay}s`,
              }}
            />
          ))}
        </div>

        {/* Realistic fireworks, crackers & "HAPPY NEW YEAR 2027" sky burst */}
        <canvas ref={canvasRef} className="tf-ny-canvas" />
      </div>

      {/* Accessible pause/play control for background celebration motion */}
      <button
        type="button"
        className="tf-ny-toggle"
        onClick={() => setUserPaused((p) => !p)}
        aria-label={userPaused ? 'Play celebration fireworks' : 'Pause celebration fireworks'}
        title={userPaused ? 'Play fireworks' : 'Pause fireworks'}
      >
        {userPaused ? '▶ Play 2027 Fireworks' : '❚❚ Pause Fireworks'}
      </button>
    </>
  );
};

export default NewYearHeroDecor;
