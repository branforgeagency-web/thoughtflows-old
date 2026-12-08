const {
  useContext,
  useEffect,
  useRef,
  useState
} = React;
const PopupContext = window.PopupContext;

/* =========================================================================
   Christmas & New Year ₹2K offer tag — a little drag-and-drop "game".
   The tag hangs on an elastic string from the top-left of the hero.
   Visitors can grab it, drag it anywhere in the hero and fling it; when
   they let go it swings back on the string and settles (simple physics).
   A quick tap / Enter opens the enquiry popup.

   Rendered by ChristmasHeroDecor (outside its aria-hidden layer so the
   button stays accessible). Turning off SHOW_CHRISTMAS_DECOR removes it.
   ========================================================================= */

const GRAVITY = 1800; // px/s²
const STIFFNESS = 2400; // string pull when stretched (per unit mass)
const STRING_DAMP = 26; // damping along the string
const AIR_DAMP = 0.9; // general air drag
const BOUNCE = 0.45; // energy kept when bouncing off the hero edges
const MAX_THROW = 4200; // px/s
const TAP_MOVE = 6; // px — below this a press counts as a tap
const TAP_TIME = 350; // ms

const HINT_KEY = 'tf-xmas-tag-played';
const HangingOfferTag = () => {
  const popup = useContext(PopupContext);
  const popupRef = useRef(popup);
  popupRef.current = popup;
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const ropeRef = useRef(null);
  const burstRef = useRef(null);
  const [showHint, setShowHint] = useState(false);

  // all simulation state lives in a ref (no React re-render per frame)
  const sim = useRef({
    p: {
      x: 0,
      y: 0
    },
    // card attach point, relative to the anchor
    v: {
      x: 0,
      y: 0
    },
    ang: 0,
    angV: 0,
    // card rotation (deg) + angular velocity
    L: 100,
    // rest length of the string
    dragging: false,
    grab: {
      x: 0,
      y: 0
    },
    press: null,
    // { x, y, t } for tap detection
    lastMove: null,
    // { x, y, t } for throw velocity
    bounds: null,
    t: 0,
    running: false,
    visible: true,
    reduced: false
  });
  useEffect(() => {
    const wrap = wrapRef.current;
    const card = cardRef.current;
    if (!wrap || !card) return undefined;
    const s = sim.current;
    s.reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const measure = () => {
      const len = parseFloat(getComputedStyle(wrap).getPropertyValue('--tfo-len')) || 100;
      const atRest = !s.dragging && Math.abs(s.p.y - s.L) < 4 && Math.abs(s.p.x) < 4;
      s.L = len;
      const host = wrap.offsetParent || wrap.parentElement;
      const hostRect = host.getBoundingClientRect();
      const a = wrap.getBoundingClientRect(); // wrap is a 0×0 box at the anchor
      const cw = card.offsetWidth;
      const ch = card.offsetHeight;
      s.bounds = {
        minX: hostRect.left - a.left + cw / 2 + 4,
        maxX: hostRect.right - a.left - cw / 2 - 4,
        minY: hostRect.top - a.top + 4,
        maxY: hostRect.bottom - a.top - ch - 4,
        ox: a.left,
        oy: a.top
      };
      if (atRest || s.t === 0) {
        s.p = {
          x: 0,
          y: len
        };
        s.v = {
          x: 0,
          y: 0
        };
      }
    };
    const render = () => {
      const {
        p,
        ang,
        L
      } = s;
      card.style.transform = `translate(${p.x}px, ${p.y}px) translateX(-50%) rotate(${ang}deg)`;
      // string: straight when taut, sagging curve when slack
      const d = Math.hypot(p.x, p.y);
      let path;
      if (d >= L - 0.5) {
        path = `M0 0 L${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      } else {
        const sag = Math.sqrt(Math.max(0, L * L - d * d)) * 0.55;
        path = `M0 0 Q${(p.x / 2).toFixed(1)} ${(p.y / 2 + sag).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      }
      if (ropeRef.current) ropeRef.current.setAttribute('d', path);
    };
    const step = dt => {
      const {
        p,
        v,
        L
      } = s;
      const b = s.bounds;
      if (!s.dragging) {
        let ax = 0;
        let ay = GRAVITY;
        if (!s.reduced) {
          // gentle winter breeze
          ax += Math.sin(s.t * 1.3) * 55 + Math.sin(s.t * 0.55 + 1) * 30;
        }
        const d = Math.hypot(p.x, p.y) || 0.0001;
        if (d > L) {
          const nx = p.x / d;
          const ny = p.y / d;
          const stretch = d - L;
          const vr = v.x * nx + v.y * ny;
          ax -= nx * (STIFFNESS * stretch + STRING_DAMP * vr);
          ay -= ny * (STIFFNESS * stretch + STRING_DAMP * vr);
        }
        ax -= v.x * AIR_DAMP;
        ay -= v.y * AIR_DAMP;
        v.x += ax * dt;
        v.y += ay * dt;
        p.x += v.x * dt;
        p.y += v.y * dt;
        if (b) {
          // bounce off the hero edges
          if (p.x < b.minX) {
            p.x = b.minX;
            v.x = Math.abs(v.x) * BOUNCE;
          }
          if (p.x > b.maxX) {
            p.x = b.maxX;
            v.x = -Math.abs(v.x) * BOUNCE;
          }
          if (p.y < b.minY) {
            p.y = b.minY;
            v.y = Math.abs(v.y) * BOUNCE;
          }
          if (p.y > b.maxY) {
            p.y = b.maxY;
            v.y = -Math.abs(v.y) * BOUNCE;
          }
        }
      }
      // card leans along the string and wobbles a little
      const d2 = Math.hypot(p.x, p.y) || 1;
      const ropeAng = -Math.atan2(p.x, Math.max(p.y, 1)) * 180 / Math.PI;
      const target = ropeAng * Math.min(1, d2 / L) - (s.dragging ? 0 : v.x * 0.004);
      const angA = 140 * (target - s.ang) - 9 * s.angV;
      s.angV += angA * dt;
      s.ang += s.angV * dt;
      s.ang = Math.max(-75, Math.min(75, s.ang));
    };
    let raf = 0;
    let last = 0;
    const loop = now => {
      raf = 0;
      if (!s.visible) {
        s.running = false;
        return;
      }
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      const SUB = 4;
      for (let i = 0; i < SUB; i += 1) {
        s.t += dt / SUB;
        step(dt / SUB);
      }
      render();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (s.running || !s.visible) return;
      s.running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    measure();
    render();
    start();

    // pause while the hero is off screen or the tab is hidden
    let io;
    const host = wrap.parentElement;
    if (typeof IntersectionObserver !== 'undefined' && host) {
      io = new IntersectionObserver(([e]) => {
        s.visible = e.isIntersecting && !document.hidden;
        if (s.visible) start();
      }, {
        threshold: 0
      });
      io.observe(host);
    }
    const onVis = () => {
      s.visible = !document.hidden;
      if (s.visible) start();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', measure);

    // ---------- pointer interaction ----------
    const local = e => ({
      x: e.clientX - s.bounds.ox,
      y: e.clientY - s.bounds.oy
    });
    const onDown = e => {
      if (e.button !== undefined && e.button !== 0) return;
      measure();
      const q = local(e);
      s.dragging = true;
      s.grab = {
        x: q.x - s.p.x,
        y: q.y - s.p.y
      };
      s.press = {
        x: e.clientX,
        y: e.clientY,
        t: performance.now()
      };
      s.lastMove = {
        x: q.x,
        y: q.y,
        t: performance.now()
      };
      s.v = {
        x: 0,
        y: 0
      };
      card.setPointerCapture?.(e.pointerId);
      card.classList.add('is-grabbed');
      setShowHint(false);
      try {
        sessionStorage.setItem(HINT_KEY, '1');
      } catch (err) {/* storage unavailable */}
      e.preventDefault();
    };
    const onMove = e => {
      if (!s.dragging) return;
      const q = local(e);
      const b = s.bounds;
      const nx = Math.max(b.minX, Math.min(b.maxX, q.x - s.grab.x));
      const ny = Math.max(b.minY, Math.min(b.maxY, q.y - s.grab.y));
      const now = performance.now();
      const lm = s.lastMove;
      const dtm = Math.max(1, now - lm.t) / 1000;
      // smoothed pointer velocity, used for the throw
      s.v.x = s.v.x * 0.6 + (nx - s.p.x) / dtm * 0.4;
      s.v.y = s.v.y * 0.6 + (ny - s.p.y) / dtm * 0.4;
      s.p.x = nx;
      s.p.y = ny;
      s.lastMove = {
        x: q.x,
        y: q.y,
        t: now
      };
    };
    const burst = speed => {
      const host2 = burstRef.current;
      if (!host2 || s.reduced) return;
      const n = Math.min(12, 4 + Math.round(speed / 400));
      for (let i = 0; i < n; i += 1) {
        const sp = document.createElement('span');
        sp.className = 'tfo-spark';
        const a = Math.random() * Math.PI * 2;
        const r = 30 + Math.random() * 50;
        sp.style.left = `${s.p.x}px`;
        sp.style.top = `${s.p.y + card.offsetHeight / 2}px`;
        sp.style.setProperty('--dx', `${Math.cos(a) * r}px`);
        sp.style.setProperty('--dy', `${Math.sin(a) * r}px`);
        sp.addEventListener('animationend', () => sp.remove());
        host2.appendChild(sp);
      }
    };
    const onUp = e => {
      if (!s.dragging) return;
      s.dragging = false;
      card.classList.remove('is-grabbed');
      card.releasePointerCapture?.(e.pointerId);
      const pr = s.press;
      const moved = pr ? Math.hypot(e.clientX - pr.x, e.clientY - pr.y) : 99;
      const held = pr ? performance.now() - pr.t : 999;
      if (moved < TAP_MOVE && held < TAP_TIME) {
        // a tap: little jiggle + open the enquiry form
        s.v = {
          x: 0,
          y: 0
        };
        s.angV += 260;
        const pc = popupRef.current;
        if (pc && pc.setIsOpen) pc.setIsOpen(true);
        return;
      }
      // a throw
      const sp = Math.hypot(s.v.x, s.v.y);
      if (sp > MAX_THROW) {
        s.v.x *= MAX_THROW / sp;
        s.v.y *= MAX_THROW / sp;
      }
      if (sp > 900) burst(sp);
    };
    card.addEventListener('pointerdown', onDown);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerup', onUp);
    card.addEventListener('pointercancel', onUp);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      s.running = false;
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', measure);
      card.removeEventListener('pointerdown', onDown);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerup', onUp);
      card.removeEventListener('pointercancel', onUp);
    };
  }, []);

  // "Drag me!" hint until the visitor has played with the tag once
  useEffect(() => {
    let played = false;
    try {
      played = sessionStorage.getItem(HINT_KEY) === '1';
    } catch (err) {/* storage unavailable */}
    if (played) return undefined;
    const t1 = setTimeout(() => setShowHint(true), 1800);
    const t2 = setTimeout(() => setShowHint(false), 12000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  const onKey = e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      sim.current.angV += 260;
      if (popup && popup.setIsOpen) popup.setIsOpen(true);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "tfo",
    ref: wrapRef
  }, /*#__PURE__*/React.createElement("svg", {
    className: "tfo-rope",
    width: "1",
    height: "1",
    "aria-hidden": "true",
    focusable: "false"
  }, /*#__PURE__*/React.createElement("path", {
    ref: ropeRef,
    d: "M0 0 L0 100"
  })), /*#__PURE__*/React.createElement("div", {
    className: "tfo-burst",
    ref: burstRef,
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    ref: cardRef,
    className: "tfo-card",
    "aria-label": "Christmas and New Year offer: 2K off, limited offer. Open the enquiry form.",
    onKeyDown: onKey
  }, /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-offer__card"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-offer__hole"
  }), /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-offer__label"
  }, "Christmas &", /*#__PURE__*/React.createElement("br", null), "New Year Offer"), /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-offer__amount"
  }, "\u20B92K ", /*#__PURE__*/React.createElement("small", null, "OFF")), /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-offer__foot"
  }, "Limited Offer")), /*#__PURE__*/React.createElement("span", {
    className: `tfo-hint${showHint ? ' is-on' : ''}`,
    "aria-hidden": "true"
  }, "Drag me! \uD83C\uDF84")));
};
window.HangingOfferTag = HangingOfferTag;