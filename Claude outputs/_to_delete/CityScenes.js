import React from "react";

/**
 * Drawn scenes behind the city blog banners (CityBlogHero.js).
 * Both use a 1440 x 740 canvas. The left half stays quiet for the headline;
 * everything that matters sits right of x = 830 so phones can show just that part.
 */

const Scene = ({ label, children }) => (
  <svg
    className="city-hero__scene"
    viewBox="0 0 1440 740"
    preserveAspectRatio="xMaxYMax slice"
    role="img"
    aria-label={label}
  >
    {children}
  </svg>
);

const range = (n) => Array.from({ length: n }, (_, i) => i);

/* One catamaran; its sail names something to check before joining an academy */
const Boat = ({ x, y, s = 1, sail, ink, lines, delay }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="city-hero__boat" style={{ animationDelay: delay }}>
      <path d="M2-196V6" stroke="#4A1410" strokeWidth="8" strokeLinecap="round" />
      <path d="M-74-178Q0-206 78-190Q96-96 72-22Q0-6-66-20Q-46-100-74-178Z" fill={sail} />
      <path d="M-74-178Q0-206 78-190L80-172Q0-188-69-160Z" fill="#fff" opacity=".35" />
      {lines.map((t, i) => (
        <text key={t} x="8" y={-104 + i * 32 - (lines.length - 1) * 8} textAnchor="middle" fontSize={t.length > 6 ? 25 : 30} fontWeight="800" fill={ink}>
          {t}
        </text>
      ))}
      <path d="M-104 0Q0 22 112-6Q96 40 52 40H-56Q-92 36-104 0Z" fill="#4A1410" />
      <path d="M-96 12Q0 32 103 7" fill="none" stroke="#FFC93C" strokeWidth="6" />
    </g>
  </g>
);

/* Chennai: sunrise at Marina Beach */
export const ChennaiScene = () => (
  <Scene label="Sunrise at Marina Beach, Chennai: the red and white lighthouse and three boats whose sails read CPC prep, live charts and placement help">
    <rect width="1440" height="740" fill="#FFC83D" />
    <circle cx="1060" cy="470" r="400" fill="#FFB52E" />
    <circle cx="1060" cy="470" r="310" fill="#FF9A2B" />
    <circle className="city-hero__sun" cx="1060" cy="470" r="220" fill="#F4511E" />

    <g fill="none" stroke="#7A1B12" strokeWidth="5" strokeLinecap="round">
      <path d="M842 212q14-16 28 0q14-16 28 0" />
      <path d="M916 168q11-13 22 0q11-13 22 0" />
      <path d="M790 262q10-12 20 0q10-12 20 0" />
    </g>

    {/* Sea */}
    <path d="M0 548H1440V740H0Z" fill="#0A7F86" />
    <path d="M858 548H1262L1216 570H904L948 588H1180L1144 608H978L1006 626H1116L1090 644H1030L1060 660Z" fill="#FF8A3C" opacity=".85" />
    <g fill="none" stroke="#7FD6CF" strokeWidth="5" strokeLinecap="round" opacity=".7">
      <path d="M60 584h120M300 574h70M520 588h150M690 570h50" />
      <path d="M170 624h90M420 632h130M640 622h60" />
    </g>

    {/* Lighthouse */}
    <path d="M1216 640Q1240 566 1300 556H1440V700H1200Z" fill="#7A2C1A" />
    <path d="M1236 640Q1262 590 1310 582H1440V700H1220Z" fill="#94401F" />
    <g>
      <path d="M1290 196H1370L1386 570H1274Z" fill="#fff" />
      <path d="M1290 196H1370L1372.400 250H1287.700ZM1285.400 304H1374.600L1376.900 358H1283.100ZM1280.800 412H1379.200L1381.500 466H1278.500ZM1276.200 520H1383.800L1386 570H1274Z" fill="#D7261E" />
      <path d="M1346 196H1370L1386 570H1352Z" fill="#4A1410" opacity=".2" />
      <path d="M1276 180H1384V198H1276Z" fill="#4A1410" />
      <path d="M1298 128H1362V180H1298Z" fill="#FFF3B8" />
      <path d="M1298 128V180M1319 128V180M1341 128V180M1362 128V180" stroke="#4A1410" strokeWidth="5" />
      <path d="M1288 130Q1330 74 1372 130Z" fill="#D7261E" />
      <path d="M1330 100V76" stroke="#4A1410" strokeWidth="6" strokeLinecap="round" />
      <path d="M1316 534a14 14 0 0 1 28 0V570H1316Z" fill="#4A1410" />
      <path d="M1322 270h16v24h-16zM1322 378h16v24h-16z" fill="#4A1410" />
    </g>
    <path className="city-hero__beam" d="M1298 134L700 20V250L1298 174Z" fill="#FFF6C9" opacity=".5" />

    <Boat x={842} y={618} s={0.94} sail="#FFFFFF" ink="#7A1B12" lines={["CPC", "prep"]} delay="0s" />
    <Boat x={1172} y={606} s={0.9} sail="#FFE36B" ink="#4A1410" lines={["Live", "charts"]} delay="-1.6s" />
    <Boat x={1008} y={646} s={1.02} sail="#0B3F5C" ink="#FFFFFF" lines={["Placement", "help"]} delay="-3s" />

    {/* Shore with a kolam border */}
    <path d="M0 688Q180 672 360 688T720 688T1080 688T1440 688V740H0Z" fill="#8F2A16" />
    <g fill="none" stroke="#fff" strokeWidth="3">
      {range(37).map((i) => (
        <path key={i} d={`M${i * 40} 716q10-16 20 0t20 0M${i * 40} 716q10 16 20 0t20 0`} />
      ))}
    </g>
    <g fill="#FFC83D">
      {range(73).map((i) => (
        <circle key={i} cx={10 + i * 20} cy="716" r="3" />
      ))}
    </g>
  </Scene>
);

/* A pink trumpet tree, as seen across Bangalore in blossom season */
const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-8 0Q-4-70-34-110M2 0Q0-80 6-150M8 0Q8-60 44-104" fill="none" stroke="#5B2A3C" strokeWidth="13" strokeLinecap="round" />
    <g fill="#E0317F">
      <circle cx="-52" cy="-130" r="46" />
      <circle cx="56" cy="-126" r="48" />
      <circle cx="4" cy="-176" r="58" />
      <circle cx="0" cy="-120" r="44" />
    </g>
    <g fill="#FF6FAE">
      <circle cx="-62" cy="-146" r="28" />
      <circle cx="42" cy="-146" r="30" />
      <circle cx="-8" cy="-196" r="36" />
    </g>
    <g fill="#FFC2DB">
      {[[-74, -156], [-44, -122], [-20, -208], [18, -184], [36, -158], [70, -134], [0, -140], [-6, -166], [84, -110]].map(([a, b]) => (
        <circle key={`${a}${b}`} cx={a} cy={b} r="8" />
      ))}
    </g>
  </g>
);

const Tower = ({ x, y, w, fill, glass, cols, rows }) => {
  const cw = (w - 16) / cols;
  return (
    <g>
      <rect x={x} y={y} width={w} height={600 - y} fill={fill} />
      {range(rows).map((r) =>
        range(cols).map((c) => (
          <rect
            key={`${r}-${c}`}
            x={x + 10 + c * cw}
            y={y + 18 + r * 32}
            width={cw - 6}
            height="20"
            fill={(r * 5 + c * 3) % 7 === 0 ? "#FFE27A" : glass}
          />
        ))
      )}
    </g>
  );
};

const STOPS = ["Search", "Resume", "Apply", "Interview", "Hired"];

/* Bangalore: the Purple Line in blossom season, each coach a step to the job */
export const BangaloreScene = () => (
  <Scene label="A purple metro train crossing Bangalore in blossom season, its coaches reading search, resume, apply, interview and hired">
    <rect width="1440" height="740" fill="#FFDCE8" />
    <circle cx="1120" cy="250" r="190" fill="#FFF3F7" />
    <g fill="#fff">
      <path d="M720 150a26 26 0 0 1 50-10a22 22 0 0 1 38 10a18 18 0 0 1 4 36H724a18 18 0 0 1-4-36z" />
      <path d="M1270 96a24 24 0 0 1 46-9a20 20 0 0 1 35 9a16 16 0 0 1 4 32H1274a16 16 0 0 1-4-32z" />
    </g>

    <Tower x={820} y={250} w={92} fill="#5A3E8C" glass="#8E73C4" cols={3} rows={8} />
    <Tower x={1250} y={170} w={100} fill="#3C2A6B" glass="#7560AE" cols={3} rows={10} />
    <Tower x={1356} y={280} w={96} fill="#5A3E8C" glass="#8E73C4" cols={3} rows={7} />
    <Tower x={764} y={350} w={70} fill="#8468B8" glass="#B7A0E0" cols={2} rows={5} />

    {/* Vidhana Soudha, simplified */}
    <g>
      <path d="M922 420H1244V600H922Z" fill="#F7E3C3" />
      <path d="M912 404H1254V424H912Z" fill="#E2C392" />
      <path d="M1008 350H1158V404H1008Z" fill="#F7E3C3" />
      <path d="M998 340H1168V354H998Z" fill="#E2C392" />
      <path d="M1032 318H1134V340H1032Z" fill="#F7E3C3" />
      <path d="M1030 318Q1032 236 1083 228Q1134 236 1136 318Z" fill="#E2C392" />
      <path d="M1056 318Q1058 252 1083 232Q1066 262 1070 318Z" fill="#fff" opacity=".55" />
      <path d="M1083 230V190" stroke="#B98A45" strokeWidth="7" strokeLinecap="round" />
      <circle cx="1083" cy="200" r="8" fill="#B98A45" />
      {[944, 1222].map((x) => (
        <g key={x}>
          <path d={`M${x - 24} 404Q${x - 22} 364 ${x} 358Q${x + 22} 364 ${x + 24} 404Z`} fill="#E2C392" />
          <path d={`M${x} 360V336`} stroke="#B98A45" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      {range(11).map((i) => (
        <path key={i} d={`M${938 + i * 28} 600V452a9 9 0 0 1 18 0V600Z`} fill="#C99F63" />
      ))}
      {range(5).map((i) => (
        <path key={i} d={`M${1021 + i * 28} 404V376a6 6 0 0 1 12 0V404Z`} fill="#C99F63" />
      ))}
    </g>

    <Tree x={872} y={600} s={1.02} />
    <Tree x={1296} y={600} s={1.12} />
    <Tree x={1424} y={600} s={0.9} />

    {/* Ground, piers and viaduct */}
    <path d="M0 690Q360 664 720 690T1440 684V740H0Z" fill="#2E8B57" />
    {[110, 390, 670, 950, 1230].map((x) => (
      <path key={x} d={`M${x - 42} 634H${x + 42}L${x + 18} 664V740H${x - 18}V664Z`} fill="#A79BB5" />
    ))}
    <path d="M0 612H1440V640H0Z" fill="#C9BFD4" />
    <path d="M0 634H1440V642H0Z" fill="#8F829E" />

    {/* Train */}
    <g transform="translate(0 6)">
    <g className="city-hero__train">
      {STOPS.map((name, i) => {
        const x = 772 + i * 124;
        const last = i === STOPS.length - 1;
        return (
          <g key={name}>
            {!last && <path d={`M${x + 118} 540h8v60h-8z`} fill="#2B1838" />}
            <path
              d={last ? `M${x} 510H${x + 84}Q${x + 116} 514 ${x + 124} 580V606H${x}Z` : `M${x} 510H${x + 120}V606H${x}Z`}
              fill="#F4F1F8"
            />
            <path d={last ? `M${x} 562H${x + 120}L${x + 124} 598H${x}Z` : `M${x} 562H${x + 120}V598H${x}Z`} fill={last ? "#D81B72" : "#6B1FA0"} />
            <path d={last ? `M${x + 8} 522H${x + 44}V552H${x + 8}ZM${x + 52} 522H${x + 82}Q${x + 100} 526 ${x + 106} 552H${x + 52}Z` : `M${x + 8} 522H${x + 38}V552H${x + 8}ZM${x + 45} 522H${x + 75}V552H${x + 45}ZM${x + 82} 522H${x + 112}V552H${x + 82}Z`} fill="#2B1838" />
            <text x={x + 60} y="588" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">
              {name}
            </text>
          </g>
        );
      })}
    </g>
    </g>
  </Scene>
);
