import React from "react";

/**
 * Hand-drawn illustrations for the blog article banners (BlogHero.js).
 * One drawing per article, all on a 520 x 480 canvas. Text is never smaller
 * than 19 units so it stays readable when the banner shrinks on a phone.
 */

const INK = "#14252B";
const PAPER = "#FFFFFF";
const LINE = "#D5DEE0";

const Art = ({ label, children }) => (
  <svg className="blog-hero__svg" viewBox="0 0 520 480" role="img" aria-label={label}>
    {children}
  </svg>
);

const Text = ({ x, y, size = 20, weight = 500, fill = INK, anchor = "start", children, ...rest }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} {...rest}>
    {children}
  </text>
);

const Tick = ({ x, y, color = "#0B8A5B" }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="16" fill={color} />
    <path d="M-7 0l5 6 9-11" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Cross = ({ x, y, color = "#D3243B" }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="16" fill={color} />
    <path d="M-6-6l12 12M6-6L-6 6" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
  </g>
);

/* 1. What is medical coding: a doctor's note becomes two codes */
export const NoteToCode = () => (
  <Art label="A doctor's note about a fever visit turned into the codes R50.9 and 99213">
    <g transform="rotate(-5 200 210)">
      <rect x="30" y="30" width="330" height="350" rx="6" fill={PAPER} className="blog-hero__paper" />
      <rect x="30" y="30" width="330" height="58" rx="6" fill="#00796B" />
      <Text x="54" y="67" size="23" weight="700" fill="#fff">Doctor's note</Text>
      <rect x="50" y="118" width="200" height="36" fill="#FFE45C" />
      <Text x="56" y="144" size="23">Patient has fever</Text>
      <path d="M56 182h270M56 212h220" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
      <rect x="50" y="240" width="184" height="36" fill="#A8F0DF" />
      <Text x="56" y="266" size="23">Clinic follow-up</Text>
      <path d="M56 304h270M56 334h160" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
    </g>
    <path d="M254 122C290 120 290 100 312 96" fill="none" stroke={INK} strokeWidth="4" />
    <path d="M240 244C300 250 300 290 300 322" fill="none" stroke={INK} strokeWidth="4" />
    <g className="blog-hero__pop">
      <rect x="310" y="48" width="200" height="104" rx="8" fill="#FFE45C" className="blog-hero__paper" />
      <Text x="330" y="102" size="46" weight="800">R50.9</Text>
      <Text x="330" y="134" size="19">Fever, unspecified</Text>
    </g>
    <g className="blog-hero__pop blog-hero__pop--late">
      <rect x="250" y="318" width="256" height="104" rx="8" fill="#A8F0DF" className="blog-hero__paper" />
      <Text x="272" y="372" size="46" weight="800">99213</Text>
      <Text x="272" y="404" size="19">Established patient visit</Text>
    </g>
  </Art>
);

/* 2. Backbone of healthcare: a spine whose vertebrae carry the system */
export const Backbone = () => {
  const bones = [
    ["Patient care", 268, 40, -7],
    ["Clinical records", 244, 124, -4],
    ["Medical codes", 236, 208, 0],
    ["Insurance claims", 250, 292, 5],
    ["Health research", 280, 376, 8],
  ];
  return (
    <Art label="A spine whose five bones read patient care, clinical records, medical codes, insurance claims and health research">
      <path d="M268 20C236 140 206 230 292 460" fill="none" stroke="#0C6B66" strokeWidth="38" strokeLinecap="round" />
      {bones.map(([name, x, y, r], i) => {
        const main = i === 2;
        return (
          <g key={name} transform={`translate(${x} ${y + 26}) rotate(${r})`} className="blog-hero__paper">
            <g fill={main ? "#0C6B66" : "#F1E9CE"}>
              <ellipse cx="-138" cy="-6" rx="58" ry="17" transform="rotate(14 -138 -6)" />
              <ellipse cx="138" cy="-6" rx="58" ry="17" transform="rotate(-14 138 -6)" />
            </g>
            <path
              d="M-120-35Q0-24 120-35Q130-34 127-22Q117 0 127 22Q130 34 120 35Q0 24-120 35Q-130 34-127 22Q-117 0-127-22Q-130-34-120-35Z"
              fill={main ? "#0C6B66" : "#FFFDF4"}
            />
            <Text x="0" y="9" size={main ? 28 : 24} weight={main ? 800 : 600} anchor="middle" fill={main ? "#FFD21F" : INK}>
              {name}
            </Text>
          </g>
        );
      })}
    </Art>
  );
};

/* 3. Five mistakes: a claim form marked up in red */
export const DeniedClaim = () => (
  <Art label="An insurance claim stamped denied, with five common mistakes marked in red">
    <g transform="rotate(3 260 240)">
      <rect x="62" y="16" width="396" height="440" rx="6" fill={PAPER} className="blog-hero__paper" />
      <Text x="92" y="66" size="28" weight="800">Insurance claim</Text>
      <path d="M92 86h336" stroke={INK} strokeWidth="3" />
      {["Incorrect codes", "Missing documentation", "Wrong modifier", "Upcoding or downcoding", "Compliance rules missed"].map((t, i) => (
        <g key={t}>
          <Cross x={110} y={122 + i * 52} />
          <Text x="140" y={130 + i * 52} size="23">{t}</Text>
          <path d={`M92 ${149 + i * 52}h336`} stroke={LINE} strokeWidth="2" />
        </g>
      ))}
    </g>
    <g transform="translate(0 18) rotate(-8 330 400)" className="blog-hero__paper">
      <rect x="196" y="358" width="268" height="86" rx="8" fill="#fff" stroke="#D3243B" strokeWidth="8" />
      <Text x="330" y="421" size="56" weight="800" anchor="middle" fill="#D3243B" letterSpacing="3">DENIED</Text>
    </g>
  </Art>
);

/* 4. CPC exam: the answer sheet, the clock and the pencil */
export const AnswerSheet = () => {
  const filled = [1, 3, 0, 2, 1, 2, 0, 3];
  return (
    <Art label="A CPC exam answer sheet: 100 questions, 4 hours, 70 percent to pass">
      <g transform="rotate(-4 200 240)">
        <rect x="40" y="26" width="300" height="430" rx="6" fill={PAPER} className="blog-hero__paper" />
        <Text x="66" y="72" size="27" weight="800">CPC answer sheet</Text>
        {filled.map((f, r) => (
          <g key={r}>
            <Text x="88" y={121 + r * 42} size="21" weight="600" anchor="end">{r + 1}</Text>
            {["A", "B", "C", "D"].map((l, c) => (
              <g key={l}>
                <circle cx={126 + c * 52} cy={114 + r * 42} r="16" fill={c === f ? "#1C2F8F" : "#fff"} stroke="#1C2F8F" strokeWidth="2.5" />
                {c !== f && <Text x={126 + c * 52} y={121 + r * 42} size="19" anchor="middle" fill="#1C2F8F">{l}</Text>}
              </g>
            ))}
          </g>
        ))}
      </g>
      <g className="blog-hero__paper">
        <circle cx="414" cy="122" r="92" fill="#FFD21F" />
        <circle cx="414" cy="122" r="76" fill="#fff" />
        <path d="M414 122V46A76 76 0 1 1 348.200 160Z" fill="#FFE98A" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M414 54v10" stroke={INK} strokeWidth="4" transform={`rotate(${i * 30} 414 122)`} />
        ))}
        <path d="M414 122V72M414 122L378 143" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <circle cx="414" cy="122" r="7" fill={INK} />
      </g>
      <g className="blog-hero__pop blog-hero__paper">
        <rect x="314" y="244" width="200" height="184" rx="8" fill="#1C2F8F" />
        <Text x="332" y="290" size="25" weight="700" fill="#fff">100 questions</Text>
        <Text x="332" y="344" size="25" weight="700" fill="#fff">4 hours</Text>
        <Text x="332" y="398" size="25" weight="700" fill="#FFD21F">70% to pass</Text>
      </g>
    </Art>
  );
};

/* 5. ICD-10-CM changes: a code read character by character */
export const CodeBlocks = () => {
  const chars = [["S", 0], ["5", 0], ["2", 0], ["5", 1], ["2", 1], ["1", 1], ["A", 2]];
  const fills = ["#FFFFFF", "#FFC65C", "#7FE3D4"];
  return (
    <Art label="The code S52.521A split into its category, its clinical detail and its encounter">
      {chars.map(([c, g], i) => {
        const last = i === 6;
        const x = 8 + i * 72 + (i > 2 ? 10 : 0) - (last ? 6 : 0);
        const y = last ? 78 : 130;
        return (
          <g key={i} className={last ? "blog-hero__drop" : undefined}>
            <g transform={last ? `rotate(9 ${x + 32} ${y + 50})` : undefined} className="blog-hero__paper">
              <rect x={x} y={y + 8} width="64" height="100" rx="8" fill={INK} opacity=".35" />
              <rect x={x} y={y} width="64" height="100" rx="8" fill={fills[g]} />
              <Text x={x + 32} y={y + 70} size="58" weight="800" anchor="middle">{c}</Text>
            </g>
          </g>
        );
      })}
      <circle cx="223" cy="226" r="6" fill="#fff" stroke={INK} strokeWidth="2" />
      <g className="blog-hero__paper">
        <rect x="8" y="272" width="496" height="178" rx="8" fill={PAPER} />
        {[
          ["S52", "Category: fracture of forearm", "#E3EAEC"],
          [".521", "Detail: torus, right radius", "#FFC65C"],
          ["A", "Encounter: initial, closed", "#7FE3D4"],
        ].map(([code, meaning, fill], i) => (
          <g key={code}>
            <rect x="28" y={290 + i * 49} width="78" height="38" rx="5" fill={fill} />
            <Text x="67" y={317 + i * 49} size="23" weight="800" anchor="middle">{code}</Text>
            <Text x="124" y={317 + i * 49} size="23">{meaning}</Text>
          </g>
        ))}
      </g>
    </Art>
  );
};

/* 6. Role of coders: the bridge between the clinic and the insurer */
export const Bridge = () => (
  <Art label="A bridge named medical coder joining a clinic to an insurer">
    <g className="blog-hero__paper">
      <rect x="4" y="150" width="128" height="250" fill="#FFFFFF" />
      <rect x="388" y="110" width="128" height="290" fill="#FFFFFF" />
      <rect x="4" y="150" width="128" height="48" fill="#E8485A" />
      <rect x="388" y="110" width="128" height="48" fill="#1F6FB5" />
      <Text x="68" y="182" size="23" weight="700" anchor="middle" fill="#fff">Clinic</Text>
      <Text x="452" y="142" size="23" weight="700" anchor="middle" fill="#fff">Insurer</Text>
      {[0, 1].map((r) => [0, 1].map((c) => (
        <g key={`${r}${c}`}>
          <rect x={24 + c * 50} y={216 + r * 40} width="36" height="26" fill="#BFE0EA" />
          <rect x={408 + c * 50} y={180 + r * 46} width="36" height="30" fill="#BFE0EA" />
        </g>
      )))}
      <path d="M68 62v44M46 84h44" stroke="#E8485A" strokeWidth="16" />
      <path d="M68 106v44" stroke="#fff" strokeWidth="5" />
    </g>
    <g fill="none" stroke="#FFD21F" strokeWidth="8" strokeLinecap="round">
      <path d="M126 318Q176 250 188 84Q260 330 332 84Q344 250 394 318" />
      <path d="M160 246v66M212 162v150M236 200v112M284 200v112M308 162v150M360 246v66" strokeWidth="4" />
    </g>
    <path d="M188 78v326M332 78v326" stroke="#FFF" strokeWidth="16" />
    <path d="M178 140h20M322 140h20" stroke="#E8485A" strokeWidth="14" />
    <rect x="126" y="308" width="268" height="60" fill="#123E2A" className="blog-hero__paper" />
    <Text x="260" y="348" size="30" weight="800" anchor="middle" fill="#fff">Medical coder</Text>
    <g className="blog-hero__cross">
      <rect x="224" y="252" width="72" height="54" rx="4" fill="#fff" className="blog-hero__paper" />
      <Text x="260" y="286" size="21" weight="700" anchor="middle">Claim</Text>
    </g>
    <path d="M0 400h520v44H0z" fill="#2E93B8" />
    <path d="M0 416q22-14 43 0t43 0 43 0 43 0 43 0 43 0 43 0 43 0 43 0 43 0 43 0 43 0" fill="none" stroke="#BDEBFA" strokeWidth="5" />
  </Art>
);

/* 7. Career path: a staircase of roles */
export const Staircase = () => {
  const steps = [
    ["Entry-level coder", 380, "#FFFFFF"],
    ["Senior coder", 296, "#FFD84D"],
    ["Coding auditor", 212, "#FF9E6B"],
    ["Coding manager", 128, "#8FE3C4"],
  ];
  return (
    <Art label="A staircase of coding roles: entry-level coder, senior coder, coding auditor, coding manager">
      {steps.map(([name, y, fill], i) => {
        const x = 6 + i * 86;
        return (
          <g key={name} className="blog-hero__paper">
            <path d={`M${x} ${y}H514V${y + 84}H${x}Z`} fill={fill} />
            <path d={`M${x} ${y}H514v10H${x}Z`} fill={INK} opacity=".16" />
            <Text x={x + 20} y={y + 54} size={i === 3 ? 25 : 27} weight="700">{name}</Text>
          </g>
        );
      })}
      <g className="blog-hero__pop">
        <path d="M400 128V20" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M403 24h92l-22 27 22 27h-92z" fill="#E8485A" />
        <Text x="412" y="59" size="24" weight="800" fill="#fff">CPC</Text>
      </g>
      <g fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 340c0-26 40-26 40 0v22H46z" fill="#00599C" stroke="none" />
        <circle cx="66" cy="300" r="17" fill="#8A5A3C" stroke="none" />
        <path d="M49 297c0-24 34-24 34 0-8-9-26-9-34 0z" fill={INK} stroke="none" />
        <path d="M58 362v14M75 362v14" stroke={INK} strokeWidth="9" />
      </g>
    </Art>
  );
};

/* 8. VETRI 108: exactly 108 seats, all counted */
export const Seats108 = () => (
  <Art label="108 free scholarships shown as 108 seats, with 300 half-fee and 600 concession scholarships">
    <g className="blog-hero__paper">
      <rect x="14" y="14" width="492" height="350" rx="8" fill="#FFF4D2" />
      {Array.from({ length: 108 }, (_, i) => {
        const x = 44 + (i % 12) * 39.300;
        const y = 48 + Math.floor(i / 12) * 34.500;
        return (
          <path
            key={i}
            d={`M${x - 11} ${y - 9}h22v11h4v9h-30v-9h4z`}
            fill={["#F2A900", "#E98300", "#C8102E"][(i + Math.floor(i / 12)) % 3]}
          />
        );
      })}
    </g>
    <g className="blog-hero__pop blog-hero__paper">
      <rect x="92" y="96" width="336" height="186" rx="8" fill="#7A0F14" />
      <Text x="260" y="214" size="142" weight="800" anchor="middle" fill="#FFC72C" letterSpacing="-4">108</Text>
      <Text x="260" y="258" size="27" weight="700" anchor="middle" fill="#fff">free scholarships</Text>
    </g>
    {[["300", "half-fee", 14], ["600", "concession", 266]].map(([n, t, x]) => (
      <g key={n} className="blog-hero__paper">
        <rect x={x} y="380" width="240" height="78" rx="8" fill="#fff" />
        <Text x={x + 20} y="432" size="36" weight="800" fill="#7A0F14">{n}</Text>
        <Text x={x + 102} y="430" size="22">{t}</Text>
      </g>
    ))}
  </Art>
);

/* 9. AI in coding: the tool suggests, the coder decides */
export const AiReview = () => (
  <Art label="Codes suggested by AI, two accepted and one rejected by a human coder">
    <g className="blog-hero__paper">
      <rect x="20" y="28" width="480" height="334" rx="12" fill="#1D0A33" />
      <circle cx="50" cy="58" r="7" fill="#FF6BC7" />
      <circle cx="74" cy="58" r="7" fill="#FFD21F" />
      <circle cx="98" cy="58" r="7" fill="#6FE3C1" />
      <Text x="482" y="66" size="21" anchor="end" fill="#E9CFFF">Suggested by AI</Text>
      {[
        ["R50.9", "Fever, unspecified", true],
        ["99213", "Clinic follow-up visit", true],
        ["J11.1", "Flu is not in the notes", false],
      ].map(([code, why, ok], i) => (
        <g key={code}>
          <rect x="40" y={90 + i * 88} width="440" height="74" rx="8" fill={ok ? "#FFFFFF" : "#FFE0E5"} />
          <Text x="58" y={138 + i * 88} size="31" weight="800">{code}</Text>
          <Text x="168" y={135 + i * 88} size="22">{why}</Text>
          {ok ? <Tick x={450} y={127 + i * 88} /> : <Cross x={450} y={127 + i * 88} />}
        </g>
      ))}
    </g>
    <g className="blog-hero__pop blog-hero__paper">
      <path d="M176 384h302a10 10 0 0 1 10 10v52a10 10 0 0 1-10 10H176l-34-36z" fill="#FFD21F" />
      <Text x="188" y="429" size="26" weight="800">Decided by the coder</Text>
    </g>
  </Art>
);

/* 10. Certified AI coder: the new interview question */
export const Interview = () => (
  <Art label="An interviewer asks what you would do when an AI code looks wrong; the candidate answers check the chart, then the guideline">
    <g className="blog-hero__paper">
      <path d="M26 26h400a14 14 0 0 1 14 14v178a14 14 0 0 1-14 14H116l-44 46 6-46H26a14 14 0 0 1-14-14V40a14 14 0 0 1 14-14z" fill="#fff" />
      <Text x="42" y="68" size="21" weight="700" fill="#2F6B55">Interviewer</Text>
      <Text x="42" y="112" size="29" weight="700">AI suggested this code,</Text>
      <Text x="42" y="150" size="29" weight="700">but it looks wrong.</Text>
      <Text x="42" y="188" size="29" weight="700">What would you do?</Text>
    </g>
    <g className="blog-hero__pop blog-hero__paper">
      <path d="M118 290h376a14 14 0 0 1 14 14v112a14 14 0 0 1-14 14h-26l6 40-44-40H118a14 14 0 0 1-14-14V304a14 14 0 0 1 14-14z" fill="#FFD84D" />
      <Text x="134" y="328" size="21" weight="700" fill="#5A4300">You</Text>
      <Text x="134" y="367" size="27" weight="700">Check the chart first,</Text>
      <Text x="134" y="403" size="27" weight="700">then the guideline.</Text>
    </g>
  </Art>
);

/* 11. FY 2027 update: the day the new code set starts */
export const CalendarPage = () => (
  <Art label="Calendar page for 1 October 2026 with 190 new, 30 deleted and 4 revised ICD-10-CM codes">
    <g transform="rotate(-4 180 220)">
      <rect x="40" y="48" width="290" height="340" rx="10" fill="#D9D9D9" />
      <rect x="34" y="40" width="290" height="340" rx="10" fill={PAPER} className="blog-hero__paper" />
      <path d="M44 40h270a10 10 0 0 1 10 10v66H34V50a10 10 0 0 1 10-10z" fill="#C32F1B" />
      <Text x="179" y="92" size="33" weight="800" anchor="middle" fill="#fff">October 2026</Text>
      <Text x="172" y="314" size="224" weight="800" anchor="middle">1</Text>
      <Text x="56" y="356" size="22" weight="600">FY 2027 begins</Text>
      {[86, 179, 272].map((x) => (
        <path key={x} d={`M${x} 22v36`} stroke={INK} strokeWidth="9" strokeLinecap="round" />
      ))}
    </g>
    {[["190", "new", "#0B7A55"], ["30", "deleted", "#C32F1B"], ["4", "revised", "#1F5FA8"]].map(([n, t, fill], i) => (
      <g key={t} className="blog-hero__pop">
        <g className="blog-hero__paper">
          <rect x={300 - i * 6} y={128 + i * 104} width="206" height="88" rx="8" fill={fill} />
          <Text x={318 - i * 6} y={187 + i * 104} size="46" weight="800" fill="#fff">{n}</Text>
          <Text x={490 - i * 6} y={183 + i * 104} size="24" weight="600" fill="#fff" anchor="end">{t}</Text>
        </g>
      </g>
    ))}
  </Art>
);

/* 12. Best course in India: the checklist to carry into a counselling session */
export const Checklist = () => (
  <Art label="A checklist before you pay: trainer, batch size, placement proof, fees in writing; typical CPC fees 25,000 to 55,000 rupees over 45 days to 3 months">
    <g transform="rotate(3 250 240)">
      <rect x="58" y="24" width="384" height="438" rx="14" fill="#8A5530" className="blog-hero__paper" />
      <rect x="78" y="58" width="344" height="384" rx="4" fill={PAPER} />
      <rect x="180" y="8" width="140" height="42" rx="8" fill="#C9D1D4" />
      <circle cx="250" cy="28" r="9" fill="#8A5530" />
      <Text x="102" y="108" size="28" weight="800">Before you pay</Text>
      {["Who is the trainer?", "How big is the batch?", "Is placement proven?", "Are fees in writing?"].map((t, i) => (
        <g key={t}>
          <Tick x={120} y={146 + i * 46} />
          <Text x="150" y={154 + i * 46} size="24">{t}</Text>
        </g>
      ))}
      <rect x="78" y="320" width="344" height="122" fill="#F6E9F2" />
      <Text x="102" y="362" size="21">Typical CPC course in India</Text>
      <Text x="102" y="396" size="27" weight="800" fill="#4B1F4F">₹25,000 to ₹55,000</Text>
      <Text x="102" y="426" size="22" weight="600">45 days to 3 months</Text>
    </g>
  </Art>
);

/* 13. Tamil Nadu: the bus to a coding career */
export const TnBus = () => (
  <Art label="A Tamil Nadu bus with the destination board Medical Coding 2027, course fees 15,000 to 23,000 rupees and 45 to 60 days">
    <ellipse cx="260" cy="456" rx="214" ry="14" fill="#000" opacity=".35" />
    <path d="M96 400h58v52H96zM366 400h58v52h-58z" fill="#1B1B1B" />
    <path d="M36 150h34v78H36zM450 150h34v78h-34z" fill="#1B1B1B" />
    <path d="M78 26h364a26 26 0 0 1 26 26v340a26 26 0 0 1-26 26H78a26 26 0 0 1-26-26V52a26 26 0 0 1 26-26z" fill="#F4C10F" className="blog-hero__paper" />
    <path d="M52 290h416v102a26 26 0 0 1-26 26H78a26 26 0 0 1-26-26z" fill="#0B6E70" />
    <rect x="80" y="44" width="360" height="66" rx="6" fill="#15110A" />
    <Text x="260" y="88" size="33" weight="800" anchor="middle" fill="#FFA32B">Medical coding 2027</Text>
    <path d="M80 122h360v154H80z" fill="#BFE6EE" />
    <path d="M80 122h150L150 276H80zM290 122h50l-80 154h-50z" fill="#fff" opacity=".45" />
    <path d="M260 122v154" stroke="#15110A" strokeWidth="6" />
    <path d="M130 272l70-46M320 272l70-46" stroke="#15110A" strokeWidth="6" strokeLinecap="round" />
    <path d="M84 126q22 30 44 0 22 30 44 0 22 30 44 0 22 30 44 0 22 30 44 0 22 30 44 0 22 30 44 0 22 30 44 0" fill="none" stroke="#F27A1A" strokeWidth="11" />
    <rect x="126" y="298" width="268" height="78" rx="6" fill="#fff" />
    <Text x="260" y="331" size="25" weight="800" anchor="middle">₹15,000 to ₹23,000</Text>
    <Text x="260" y="361" size="22" weight="600" anchor="middle">45 to 60 days</Text>
    <circle cx="90" cy="338" r="22" fill="#FFF6CF" stroke="#fff" strokeWidth="5" />
    <circle cx="430" cy="338" r="22" fill="#FFF6CF" stroke="#fff" strokeWidth="5" />
    <rect x="40" y="388" width="440" height="26" rx="8" fill="#E9EEF0" />
  </Art>
);

/* 14. CEUs: 36 credits around a two-year ring */
export const CeuRing = () => (
  <Art label="A ring of 36 credits: 36 CEUs every two years, at least 24 from Curriculum A and up to 12 from Curriculum B">
    <g className="blog-hero__paper">
      <circle cx="260" cy="196" r="186" fill={PAPER} />
      {Array.from({ length: 36 }, (_, i) => (
        <rect key={i} x="252" y="22" width="16" height="50" rx="5" fill={i < 24 ? "#0063A6" : "#FFB020"} transform={`rotate(${i * 10 + 5} 260 196)`} />
      ))}
    </g>
    <Text x="260" y="196" size="112" weight="800" anchor="middle" letterSpacing="-3">36</Text>
    <Text x="260" y="236" size="28" weight="700" anchor="middle">CEUs</Text>
    <Text x="260" y="270" size="24" anchor="middle">every 2 years</Text>
    {[["#0063A6", "24 or more", "Curriculum A", 12], ["#FFB020", "Up to 12", "Curriculum B", 266]].map(([fill, n, t, x]) => (
      <g key={t} className="blog-hero__paper">
        <rect x={x} y="382" width="242" height="82" rx="8" fill="#fff" />
        <rect x={x} y="382" width="14" height="82" fill={fill} />
        <Text x={x + 32} y="417" size="26" weight="800">{n}</Text>
        <Text x={x + 32} y="447" size="21">{t}</Text>
      </g>
    ))}
  </Art>
);
