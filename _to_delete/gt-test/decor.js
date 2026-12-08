function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useContext,
  useEffect,
  useMemo,
  useRef
} = React;
const PopupContext = window.PopupContext;
const HangingOfferTag = () => null;
const christmasTree = "t.webp",
  snowBank = "s.webp",
  snowDrift = "s.webp";

/* =========================================================================
   Christmas / winter decoration layer for the HOMEPAGE HERO ONLY.
   Rendered inside .cinematic-hero-wrapper > .hero-underlayer, between the
   dark gradient overlay (z 2) and the footer row (z 10). Purely decorative:
   aria-hidden, pointer-events: none, no content changes.

   Layers (back → front):
     atmosphere · sky sparkles · shooting stars ·
     decorated tree (+ star halo, twinkling lights, gift boxes) · snow

   To switch the theme off after the season, set SHOW_CHRISTMAS_DECOR to
   false (or remove <ChristmasHeroDecor /> from CinematicHero.jsx).
   ========================================================================= */
const SHOW_CHRISTMAS_DECOR = true;

/* Small deterministic PRNG so the decoration looks identical on every render */
const prng = seed => {
  let a = seed >>> 0;
  return () => {
    a = a + 0x6d2b79f5 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
const r1 = n => Math.round(n * 10) / 10;

/* ---------- Snowflakes ---------- */
const buildFlakes = count => {
  const rand = prng(1225);
  return Array.from({
    length: count
  }, (_, i) => {
    const depth = rand(); // 0 = far, 1 = near
    const size = r1(2.6 + Math.pow(depth, 1.5) * 6.4);
    const fall = r1(16 - depth * 8 + rand() * 4); // near flakes fall faster
    const crystal = i % 4 === 0;
    const crystalSize = r1(8 + depth * 9);
    return {
      id: i,
      left: r1(rand() * 100),
      size: crystal ? crystalSize : size,
      opacity: r1(crystal ? 0.7 + depth * 0.3 : 0.55 + depth * 0.45),
      crystal,
      spin: r1(6 + rand() * 8),
      spinDir: rand() > 0.5 ? 'normal' : 'reverse',
      fall: crystal ? r1(fall * 1.3) : fall,
      delay: r1(-rand() * fall),
      drift: Math.round(14 + rand() * 42),
      sway: r1(3 + rand() * 4),
      swayDelay: r1(-rand() * 6),
      soft: depth > 0.85
    };
  });
};

/* ---------- Sky sparkles (upper part of the hero) ---------- */
const buildSparkles = count => {
  const rand = prng(2412);
  return Array.from({
    length: count
  }, (_, i) => ({
    id: i,
    left: r1(4 + rand() * 92),
    top: r1(14 + rand() * 40),
    size: r1(6 + rand() * 10),
    dur: r1(2.4 + rand() * 2.6),
    delay: r1(-rand() * 5)
  }));
};

/* ---------- Realistic gift boxes (3D, shaded, satin ribbons) ----------
   Each box is drawn with a front face, a darker side face, a lid that
   overhangs slightly, a ribbon wrapping both ways and a satin bow. */
const GIFTS = [
// big red box, gold ribbon (back)
{
  id: 'a',
  x: 14,
  y: 140,
  w: 84,
  h: 70,
  d: 26,
  lid: 15,
  paper: ['#d4202f', '#a3121d', '#6e0a12', '#e8414c'],
  ribbon: ['#fff0b8', '#e6b84a', '#9c7222'],
  delay: 0.9
},
// gold box, red ribbon
{
  id: 'b',
  x: 128,
  y: 141,
  w: 62,
  h: 50,
  d: 20,
  lid: 12,
  paper: ['#f4d27c', '#c99a3a', '#8c6420', '#fbe5a6'],
  ribbon: ['#ff8a92', '#c8192a', '#7a0c15'],
  delay: 1.1
},
// small white box, red ribbon (front)
{
  id: 'c',
  x: 84,
  y: 146,
  w: 46,
  h: 34,
  d: 16,
  lid: 9,
  paper: ['#ffffff', '#e3e8ee', '#aeb8c4', '#ffffff'],
  ribbon: ['#ff8a92', '#c8192a', '#7a0c15'],
  delay: 1.3
}];

// lumps of snow along the lid's front edge [position across, radius × lid height]
const SNOW_BUMPS = [[0.04, 0.42], [0.17, 0.5], [0.31, 0.44], [0.46, 0.52], [0.6, 0.46], [0.74, 0.5], [0.88, 0.44], [0.98, 0.38]];
// little clumps hanging over the lid's front
const SNOW_DRIPS = [[0.1, 0.28], [0.37, 0.24], [0.68, 0.3], [0.9, 0.22]];
const pts = arr => arr.map(p => p.map(n => Math.round(n * 10) / 10).join(',')).join(' ');
const GiftBox = ({
  id,
  x,
  y,
  w,
  h,
  d,
  lid,
  paper,
  ribbon,
  delay,
  onOpen
}) => {
  const o = 3; // lid overhang
  const dx = d; // depth offset (to the right / up)
  const dy = -d * 0.55;
  const top = y - h - lid; // y of the lid's front top edge
  const rw = Math.max(7, w * 0.13); // ribbon width
  const cx = x + w / 2;
  // point on the lid top face: u across (0..1), v into depth (0..1)
  const T = (u, v) => [x - o + u * (w + 2 * o) + v * dx, top + v * dy];
  // point on the box side face: v depth, t height (0 bottom .. 1 top)
  const S = (v, t) => [x + w + v * dx, y - t * h + v * dy];
  // point on the lid side face
  const LS = (v, t) => [x + w + o + v * dx, y - h - t * lid + v * dy];
  const ru = rw / (w + 2 * o) / 2;
  const rv = 0.16;
  const g = n => `tfx-${id}-${n}`;
  const [bx, by] = T(0.5, 0.5);
  const k = rw;
  return /*#__PURE__*/React.createElement("g", {
    className: "tf-xmas-gift-hit",
    onClick: onOpen
  }, /*#__PURE__*/React.createElement("title", null, "Open the gift to register"), /*#__PURE__*/React.createElement("g", {
    className: "tf-xmas-gift",
    style: {
      animationDelay: `${delay}s`
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: g('front'),
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: paper[3]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "35%",
    stopColor: paper[0]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: paper[1]
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: g('side'),
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: paper[1]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: paper[2]
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: g('top'),
    x1: "0",
    y1: "1",
    x2: "1",
    y2: "0"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: paper[3]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: paper[0]
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: g('rib'),
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "0"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: ribbon[2]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "30%",
    stopColor: ribbon[1]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "50%",
    stopColor: ribbon[0]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "70%",
    stopColor: ribbon[1]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: ribbon[2]
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: g('ribs'),
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: ribbon[1]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: ribbon[2]
  })), /*#__PURE__*/React.createElement("radialGradient", {
    id: g('loop'),
    cx: "0.35",
    cy: "0.35",
    r: "0.8"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: ribbon[0]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "55%",
    stopColor: ribbon[1]
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: ribbon[2]
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: g('shine'),
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "0"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#fff",
    stopOpacity: "0"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "50%",
    stopColor: "#fff",
    stopOpacity: "0.22"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "#fff",
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("polygon", {
    points: pts([S(0, 1), S(1, 1), S(1, 0), S(0, 0)]),
    fill: `url(#${g('side')})`
  }), /*#__PURE__*/React.createElement("rect", {
    x: x,
    y: y - h,
    width: w,
    height: h,
    fill: `url(#${g('front')})`
  }), /*#__PURE__*/React.createElement("rect", {
    x: x + w * 0.08,
    y: y - h,
    width: w * 0.22,
    height: h,
    fill: `url(#${g('shine')})`
  }), /*#__PURE__*/React.createElement("rect", {
    x: cx - rw / 2,
    y: y - h,
    width: rw,
    height: h,
    fill: `url(#${g('rib')})`
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts([S(0.5 - rv, 1), S(0.5 + rv, 1), S(0.5 + rv, 0), S(0.5 - rv, 0)]),
    fill: `url(#${g('ribs')})`,
    opacity: "0.9"
  }), /*#__PURE__*/React.createElement("rect", {
    x: x,
    y: y - h,
    width: w,
    height: "4",
    fill: "rgba(0,0,0,0.28)"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts([LS(0, 1), LS(1, 1), LS(1, 0), LS(0, 0)]),
    fill: `url(#${g('side')})`
  }), /*#__PURE__*/React.createElement("rect", {
    x: x - o,
    y: top,
    width: w + 2 * o,
    height: lid,
    rx: "1.5",
    fill: `url(#${g('front')})`
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts([T(0, 0), T(0, 1), T(1, 1), T(1, 0)]),
    fill: `url(#${g('top')})`
  }), /*#__PURE__*/React.createElement("rect", {
    x: cx - rw / 2,
    y: top,
    width: rw,
    height: lid,
    fill: `url(#${g('rib')})`
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts([LS(0.5 - rv, 1), LS(0.5 + rv, 1), LS(0.5 + rv, 0), LS(0.5 - rv, 0)]),
    fill: `url(#${g('ribs')})`,
    opacity: "0.9"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts([T(0.5 - ru, 0), T(0.5 - ru, 1), T(0.5 + ru, 1), T(0.5 + ru, 0)]),
    fill: ribbon[1]
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts([T(0, 0.5 - rv), T(0, 0.5 + rv), T(1, 0.5 + rv), T(1, 0.5 - rv)]),
    fill: ribbon[1]
  }), /*#__PURE__*/React.createElement("polygon", {
    points: pts([T(0.5 - ru * 0.35, 0), T(0.5 - ru * 0.35, 1), T(0.5 + ru * 0.2, 1), T(0.5 + ru * 0.2, 0)]),
    fill: ribbon[0],
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${T(0, 0)[0] - 1} ${T(0, 0)[1] + 1} L${T(0, 1)[0]} ${T(0, 1)[1]} L${T(1, 1)[0]} ${T(1, 1)[1]} L${T(1, 0)[0] + 1} ${T(1, 0)[1] + 1} Z`,
    fill: "url(#tfx-snowcap)",
    opacity: "0.96"
  }), SNOW_BUMPS.map(([u, r], i) => {
    const [px, py] = T(u, 0.05);
    return /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: px,
      cy: py + 1,
      r: lid * r,
      fill: "url(#tfx-snowcap)"
    });
  }), SNOW_DRIPS.map(([u, r], i) => /*#__PURE__*/React.createElement("ellipse", {
    key: `d${i}`,
    cx: x - o + u * (w + 2 * o),
    cy: top + lid * 0.35,
    rx: lid * r,
    ry: lid * r * 1.25,
    fill: "url(#tfx-snowcap)"
  })), /*#__PURE__*/React.createElement("line", {
    x1: x - o,
    y1: top + 0.5,
    x2: x + w + o,
    y2: top + 0.5,
    stroke: "#fff",
    strokeOpacity: "0.35",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("g", {
    transform: `translate(${bx} ${by})`
  }, /*#__PURE__*/React.createElement("path", {
    d: `M0 0 C${-k * 0.6} ${k * 0.9} ${-k * 0.4} ${k * 1.9} ${-k * 0.9} ${k * 2.3} L${-k * 0.4} ${k * 2.1} L${-k * 0.2} ${k * 2.6} C0 ${k * 1.6} ${k * 0.2} ${k * 0.8} 0 0Z`,
    fill: `url(#${g('ribs')})`
  }), /*#__PURE__*/React.createElement("path", {
    d: `M0 0 C${k * 0.5} ${k * 0.9} ${k * 0.9} ${k * 1.6} ${k * 1.3} ${k * 2.0} L${k * 1.4} ${k * 1.5} L${k * 1.8} ${k * 1.8} C${k * 1.2} ${k * 1.1} ${k * 0.5} ${k * 0.5} 0 0Z`,
    fill: `url(#${g('ribs')})`
  }), /*#__PURE__*/React.createElement("path", {
    d: `M0 0 C${-k * 0.8} ${-k * 1.6} ${-k * 2.6} ${-k * 1.4} ${-k * 2.1} ${-k * 0.3} C${-k * 1.8} ${k * 0.3} ${-k * 0.8} ${k * 0.3} 0 0Z`,
    fill: `url(#${g('loop')})`
  }), /*#__PURE__*/React.createElement("path", {
    d: `M0 0 C${k * 0.8} ${-k * 1.6} ${k * 2.6} ${-k * 1.4} ${k * 2.1} ${-k * 0.3} C${k * 1.8} ${k * 0.3} ${k * 0.8} ${k * 0.3} 0 0Z`,
    fill: `url(#${g('loop')})`
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${-k * 0.4} ${-k * 0.2} C${-k} ${-k * 0.9} ${-k * 1.7} ${-k * 0.8} ${-k * 1.6} ${-k * 0.3}`,
    fill: "none",
    stroke: ribbon[2],
    strokeOpacity: "0.5",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${k * 0.4} ${-k * 0.2} C${k} ${-k * 0.9} ${k * 1.7} ${-k * 0.8} ${k * 1.6} ${-k * 0.3}`,
    fill: "none",
    stroke: ribbon[2],
    strokeOpacity: "0.5",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "0",
    cy: "0",
    rx: k * 0.42,
    ry: k * 0.36,
    fill: `url(#${g('loop')})`,
    stroke: ribbon[2],
    strokeOpacity: "0.4",
    strokeWidth: "0.8"
  }))));
};

/* ---------- Twinkling lights on the tree (positions in % of the tree box) ---------- */
const buildGlints = count => {
  const rand = prng(777);
  return Array.from({
    length: count
  }, (_, i) => {
    const y = 18 + rand() * 72; // 18% … 90% down the tree
    const half = Math.max(6, (y - 8) * 0.52); // tree widens towards the bottom
    return {
      id: i,
      left: r1(50 + (rand() * 2 - 1) * half),
      top: r1(y),
      size: r1(10 + rand() * 12),
      dur: r1(1.6 + rand() * 2.2),
      delay: r1(-rand() * 4)
    };
  });
};

/* Glitter twinkles on the snowbank (% of the tree box) */
const SNOW_GLINTS = [{
  id: 0,
  left: 12,
  bottom: 22,
  size: 9,
  dur: 2.6,
  delay: -0.4
}, {
  id: 1,
  left: 38,
  bottom: 9,
  size: 7,
  dur: 3.1,
  delay: -1.7
}, {
  id: 2,
  left: 64,
  bottom: 14,
  size: 8,
  dur: 2.2,
  delay: -0.9
}, {
  id: 3,
  left: 96,
  bottom: 6,
  size: 7,
  dur: 3.4,
  delay: -2.3
}, {
  id: 4,
  left: 124,
  bottom: 4,
  size: 8,
  dur: 2.8,
  delay: -1.2
}, {
  id: 5,
  left: 4,
  bottom: 8,
  size: 6,
  dur: 2.4,
  delay: -2.8
}];

/* ---------- Main decoration layer ---------- */
const ChristmasHeroDecor = () => {
  const rootRef = useRef(null);
  const popup = useContext(PopupContext);
  // clicking a gift box opens the register / enquiry popup
  const openRegister = () => {
    if (popup && popup.setIsOpen) popup.setIsOpen(true);
  };
  const flakes = useMemo(() => buildFlakes(140), []);
  const sparkles = useMemo(() => buildSparkles(22), []);
  const glints = useMemo(() => buildGlints(16), []);

  // Pause all decoration animations while the hero is scrolled out of view
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => el.classList.toggle('is-paused', !entry.isIntersecting), {
      threshold: 0
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (!SHOW_CHRISTMAS_DECOR) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(HangingOfferTag, null), /*#__PURE__*/React.createElement("div", {
    ref: rootRef,
    className: "tf-xmas",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-frost"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-glow tf-xmas-glow--left"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-glow tf-xmas-glow--right"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-sky"
  }, sparkles.map(s => /*#__PURE__*/React.createElement("span", {
    key: s.id,
    className: "tf-xmas-sparkle",
    style: {
      left: `${s.left}%`,
      top: `${s.top}%`,
      width: `${s.size}px`,
      height: `${s.size}px`,
      '--tfx-dur': `${s.dur}s`,
      '--tfx-delay': `${s.delay}s`
    }
  }))), /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-shoot tf-xmas-shoot--1"
  }), /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-shoot tf-xmas-shoot--2"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-powder"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-powder tf-xmas-powder--near"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-tree"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-tree__frost"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-tree__glow"
  }), /*#__PURE__*/React.createElement("img", {
    src: snowBank,
    alt: "Winter snow bank decoration",
    className: "tf-xmas-tree__bank",
    draggable: "false",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-tree__snowglints"
  }, SNOW_GLINTS.map(g => /*#__PURE__*/React.createElement("span", {
    key: g.id,
    className: "tf-xmas-glint is-snow",
    style: {
      left: `${g.left}%`,
      bottom: `${g.bottom}%`,
      width: `${g.size}px`,
      height: `${g.size}px`,
      '--tfx-dur': `${g.dur}s`,
      '--tfx-delay': `${g.delay}s`
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-tree__halo"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-tree__rays"
  }), /*#__PURE__*/React.createElement("img", {
    src: christmasTree,
    alt: "Festive decorated Christmas tree",
    className: "tf-xmas-tree__img",
    draggable: "false",
    loading: "eager",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-tree__glints"
  }, glints.map(g => /*#__PURE__*/React.createElement("span", {
    key: g.id,
    className: "tf-xmas-glint",
    style: {
      left: `${g.left}%`,
      top: `${g.top}%`,
      width: `${g.size}px`,
      height: `${g.size}px`,
      '--tfx-dur': `${g.dur}s`,
      '--tfx-delay': `${g.delay}s`
    }
  }))), /*#__PURE__*/React.createElement("svg", {
    className: "tf-xmas-gifts",
    viewBox: "0 0 250 150",
    focusable: "false"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
    id: "tfx-snowcap",
    cx: "0.4",
    cy: "0.3",
    r: "0.8"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#ffffff"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "70%",
    stopColor: "#f1f5fa"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "#c8d4e2"
  })), /*#__PURE__*/React.createElement("filter", {
    id: "tfx-gift-shadow",
    x: "-30%",
    y: "-100%",
    width: "160%",
    height: "300%"
  }, /*#__PURE__*/React.createElement("feGaussianBlur", {
    stdDeviation: "4"
  }))), /*#__PURE__*/React.createElement("ellipse", {
    cx: "128",
    cy: "143",
    rx: "118",
    ry: "7",
    fill: "rgba(0,0,0,0.45)",
    filter: "url(#tfx-gift-shadow)"
  }), GIFTS.map(g => /*#__PURE__*/React.createElement(GiftBox, _extends({
    key: g.id
  }, g, {
    onOpen: openRegister
  })))), /*#__PURE__*/React.createElement("img", {
    src: snowDrift,
    alt: "Winter snow drift decoration",
    className: "tf-xmas-tree__drift",
    draggable: "false",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("div", {
    className: "tf-xmas-snow"
  }, flakes.map(f => /*#__PURE__*/React.createElement("span", {
    key: f.id,
    className: `tf-xmas-flake${f.crystal ? ' is-crystal' : f.soft ? ' is-soft' : ''}`,
    style: {
      left: `${f.left}%`,
      '--tfx-fall': `${f.fall}s`,
      '--tfx-delay': `${f.delay}s`
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tf-xmas-flake__inner",
    style: {
      width: `${f.size}px`,
      height: `${f.size}px`,
      opacity: f.opacity,
      '--tfx-drift': `${f.drift}px`,
      '--tfx-sway': `${f.sway}s`,
      '--tfx-sway-delay': `${f.swayDelay}s`,
      '--tfx-spin': `${f.spin}s`,
      '--tfx-spin-dir': f.spinDir
    }
  }, f.crystal && /*#__PURE__*/React.createElement("i", {
    className: "tf-xmas-crystal"
  })))))));
};
window.Decor = ChristmasHeroDecor;