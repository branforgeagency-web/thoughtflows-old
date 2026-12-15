import React, { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowUpRight,
  Plus,
  Minus,
  GraduationCap,
  CheckCircle2,
  Award,
  Users,
  Briefcase,
  FileCheck2,
  ShieldCheck,
  BookOpen,
  Check,
  BadgeCheck,
  ClipboardList,
  HeartPulse,
  Stethoscope,
} from "lucide-react";
import { PopupContext } from "../context/PopupContext";
import { mediaUrl } from "../config/media";
import "./RCM.css";
import "./CIRCC.css";

const PAGE_URL = "https://www.thoughtflows.in/circc";
const PAGE_TITLE = "CIRCC Certification Training | ThoughtFlows Academy";
const PAGE_DESCRIPTION =
  "Prepare for AAPC CIRCC certification with a 45-day course in interventional radiology and cardiovascular coding. Practical sessions, mock tests. Enquire now.";

const interior = (p) => mediaUrl(`images/Interiors/${p}`);
const photos = {
  hero: interior("svm/svm-photo-03.jpg"),
  liveClass: interior("svm/svm-photo-05.jpg"),
  smallGroup: interior("svm/svm-photo-08.jpg"),
  team: interior("hopes/hopes-photo-04.jpg"),
  boardroom: interior("hopes/hopes-photo-02.jpg"),
  reception: interior("hopes/hopes-photo-06.jpg"),
};
const bgPhoto = (src) => ({ "--bg": `url("${src}")` });

/* ---------------- Content (as supplied) ---------------- */

const courseGlance = [
  ["Training Duration", "45 Days"],
  ["Course Fee", "₹21,000"],
  ["Training Mode", "Online & Offline"],
  ["Training Language", "English"],
  ["Practical Sessions", "Included"],
  ["Mock Tests", "Included"],
  ["Curriculum", "Structured 12-Module Curriculum"],
];

const pursueReasons = [
  "Coding of interventional radiology and vascular procedures.",
  "Coding of cardiovascular and cardiac catheterisation procedures.",
  "More in-depth knowledge of documentation and coding requirements for these procedures.",
  "CPT and HCPCS Level II coding of these procedures.",
  "Coding and compliance responsibilities related to these procedures.",
];

const challenges = [
  "Interpreting reports describing multiple procedures and services.",
  "Knowing various areas of the vasculature and treatments performed there.",
  "Applying appropriate bundling rules and modifiers.",
  "Assessing the documentation to assign the most appropriate code.",
  "Keeping current with coding guidelines specific to cardiovascular procedures.",
];

const certComparison = [
  {
    cert: "CPC",
    name: "Certified Professional Coder",
    focus: "Professional medical coding across physician services, procedures and outpatient settings.",
  },
  {
    cert: "CCC",
    name: "Certified Cardiology Coder",
    focus: "Cardiology-related coding, including cardiovascular services and procedures.",
  },
  {
    cert: "CIRCC",
    name: "Certified Interventional Radiology Cardiovascular Coder",
    focus: "Specialised coding for interventional radiology, vascular and cardiovascular procedures.",
  },
];

const rightForYou = [
  { cert: "CPC", text: "Suitable for coders wishing to acquire, or expand on, their general coding knowledge.", icon: GraduationCap },
  { cert: "CCC", text: "For coders specialising in cardiology.", icon: HeartPulse },
  { cert: "CIRCC", text: "For coders with extensive coding experience who wish to specialise in more advanced cardiovascular procedures.", icon: Stethoscope },
];

const whoNeeds = [
  { label: "CPC and COC Certified Coders", text: "Looking to expand their coding expertise into other specialties." },
  { label: "Interventional Radiology Coders", text: "Wishing to increase their knowledge of more complex procedures in this field." },
  { label: "Cardiology and Cardiovascular Coders", text: "Interested in coding procedures performed in these specialties." },
  { label: "Vascular Surgery and Cath Lab Coders", text: "Working with vascular and cardiac interventions." },
  { label: "Medical Coding Auditors and Quality Assurance Professionals", text: "Looking to strengthen their knowledge of coding and compliance issues in these specialties." },
];

const preparation = [
  "A foundation in medical coding concepts and guidelines.",
  "Knowledge of medical terminology and anatomy.",
  "Familiarity with CPT, HCPCS Level II and ICD-10-CM coding manuals.",
  "Ability to read and interpret medical documentation.",
  "Some medical coding experience, preferably in outpatient coding.",
];

const trainingModules = [
  { num: 1, title: "Foundations of Interventional Coding", topics: ["Diagnostic and therapeutic procedures", "Interventional coding terminology and report structure", "Coding resources and guideline updates"] },
  { num: 2, title: "Cardiovascular and Vascular Anatomy", topics: ["Heart chambers, valves and coronary circulation", "Arterial and venous systems", "Vascular territories, laterality and common vascular conditions"] },
  { num: 3, title: "Coding Systems and Documentation", topics: ["CPT, HCPCS Level II and ICD-10-CM", "Procedure reports and diagnosis linkage", "Modifiers and professional/technical components"] },
  { num: 4, title: "Imaging and Vascular Access", topics: ["Fluoroscopy, ultrasound and CT guidance", "Angiography and venography", "Catheterisation and imaging-related coding concepts"] },
  { num: 5, title: "Peripheral Vascular Interventions", topics: ["Angioplasty, stenting and atherectomy", "Lower-extremity revascularisation", "Thrombectomy and thrombolysis"] },
  { num: 6, title: "Embolization and Aortic Interventions", topics: ["Embolization procedures and treatment objectives", "EVAR and TEVAR procedures", "Graft documentation and follow-up services"] },
  { num: 7, title: "Nonvascular Interventional Radiology", topics: ["Biopsies, aspiration and abscess drainage", "Tumour ablation", "Biliary and urinary drainage procedures"] },
  { num: 8, title: "Venous Access and Device Services", topics: ["Central venous catheters, PICCs and ports", "Catheter insertion, replacement and removal", "Dialysis access and device-related services"] },
  { num: 9, title: "Cardiac Catheterization and Coronary Intervention", topics: ["Right and left heart catheterisation", "Coronary angiography and haemodynamic studies", "Percutaneous coronary intervention (PCI)"] },
  { num: 10, title: "Electrophysiology and Cardiac Devices", topics: ["Electrophysiology studies and ablation", "Pacemakers and implantable cardioverter-defibrillators (ICDs)", "Lead-related services and device interrogation"] },
  { num: 11, title: "Compliance, Auditing and Reimbursement", topics: ["NCCI edits and Medically Unlikely Edits (MUEs)", "Payer policies and medical necessity", "Modifier validation, unbundling and denial analysis"] },
  { num: 12, title: "Practical Cases and Exam Preparation", topics: ["Review of simulated interventional procedure reports", "Vascular mapping and procedure identification", "Coding rationale and error identification", "Timed practice questions and mock examinations"] },
];

const examPrep = [
  { title: "Hands-On Training", desc: "Participate in hands-on training to help with the more difficult areas of interventional radiology and cardiovascular coding.", icon: FileCheck2 },
  { title: "Mock Tests", desc: "Take mock tests to assess your knowledge of the topics covered and get practice with the types of questions on the exam.", icon: ShieldCheck },
  { title: "Curriculum Coverage", desc: "Go through each of the 12 modules of the curriculum to cover vascular anatomy, interventional procedures, and cardiovascular coding and documentation.", icon: BookOpen },
];

const whyThoughtFlows = [
  { title: "AAPC Approved Provider", desc: "ThoughtFlows is listed on the AAPC website as an approved school to offer coding instruction to the public.", icon: Award },
  { title: "Years of Experience Teaching Medical Coding", desc: "Since 2016, ThoughtFlows has been offering coding classes in many locations to assist coding professionals at all levels of their career.", icon: GraduationCap },
  { title: "Large Student Body", desc: "To date, over 35,000 students have attended one of ThoughtFlows’ coding classes, and more than 30,000 have found employment in the field of medical coding.", icon: Users },
  { title: "CIRCC Preparation", desc: "The 45-day CIRCC course of study consists of 12 modules of instruction, along with hands-on coding and practice tests. Certified Interventional Radiology Cardiovascular Coder training at ThoughtFlows helps learners prepare to sit for the CIRCC exam.", icon: ClipboardList },
];
const bentoTints = ["rcx-tint-teal", "rcx-tint-cream", "rcx-tint-sky", "rcx-tint-mint"];

const examFormat = [
  ["Certification Body", "AAPC"],
  ["Exam Format", "Multiple-choice questions"],
  ["Number of Questions", "100"],
  ["Examination Duration", "4 Hours"],
  ["Passing Score", "70%"],
  ["Exam Options", "Online with remote proctor or at a testing centre"],
];

const examReferences = [
  "AMA CPT Professional Edition",
  "HCPCS Level II",
  "Charts or pictures showing the vascular system",
];

const maintainCredential = [
  "Stay an active member of AAPC.",
  "Earn 36 Continuing Education Units (CEUs) every 2 years.",
  "Of those 36 CEUs, at least 16 must be CIRCC-related.",
];

const careerRoles = [
  { role: "Interventional radiology coder", desc: "Codes procedures done using imaging guidance." },
  { role: "Cardiovascular coder", desc: "Codes procedures and services related to the cardiovascular system." },
  { role: "Cath lab coder", desc: "Codes procedures done in the cardiac catheterization lab." },
  { role: "Vascular surgery coder", desc: "Codes procedures done on the vascular system." },
  { role: "Medical coding auditor", desc: "Reviews coders' work to assess accuracy and compliance with regulations." },
  { role: "Coding quality analyst", desc: "Assists with and recommends changes to improve coding processes and outcomes." },
  { role: "Senior specialty coder/subject matter expert", desc: "Provides coding guidance to other members of the coding team on more difficult coding situations." },
];

const faqItems = [
  { q: "1. What is CIRCC certification?", a: "CIRCC stands for Certified Interventional Radiology Cardiovascular Coder. It is an advanced specialty credential awarded by the American Academy of Professional Coders (AAPC), focusing on interventional radiology, vascular and cardiovascular coding." },
  { q: "2. How long is the CIRCC training programme at ThoughtFlows Medical Coding Academy?", a: "The Certified Interventional Radiology Cardiovascular Coder course at ThoughtFlows is a 45-day training programme covering interventional radiology, vascular and cardiovascular coding topics." },
  { q: "3. What is the fee for CIRCC training at ThoughtFlows?", a: "The CIRCC training programme fee at ThoughtFlows Medical Coding Academy is ₹21,000." },
  { q: "4. Does ThoughtFlows Medical Coding Academy offer online and offline CIRCC training?", a: "Yes. ThoughtFlows Medical Coding Academy offers CIRCC training through both online and offline learning modes." },
  { q: "5. What is the language of instruction for CIRCC training at ThoughtFlows?", a: "The CIRCC training programme at ThoughtFlows Medical Coding Academy is conducted in English." },
  { q: "6. Who can enrol in CIRCC training?", a: "Certified Interventional Radiology Cardiovascular Coder training is suitable for medical coding professionals with a strong foundation in coding concepts, particularly those working in radiology, cardiology, cardiovascular or vascular surgery coding." },
  { q: "7. What topics are covered in the ThoughtFlows CIRCC curriculum?", a: "The 12-module CIRCC curriculum at ThoughtFlows covers vascular anatomy, interventional coding, imaging and vascular access, peripheral vascular interventions, embolization, cardiac catheterisation, coronary interventions, compliance, auditing and exam preparation." },
  { q: "8. Does completing CIRCC training at ThoughtFlows provide AAPC certification?", a: "No. ThoughtFlows Medical Coding Academy provides CIRCC exam preparation training. The CIRCC credential is awarded by AAPC to candidates who fulfil its requirements and successfully pass the certification examination." },
];

const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://thoughtflows.in/#organization",
      name: "ThoughtFlows Medical Coding Academy",
      url: "https://thoughtflows.in",
      logo: "https://amplify-d16vhnu5amcbsu-ma-thoughtflowsstoragebucke-0tvgcluheq7z.s3.ap-south-1.amazonaws.com/media/images/image2.png",
      telephone: "+91 93845 76852",
      email: "info@thoughtflows.in",
    },
    {
      "@type": "Course",
      "@id": `${PAGE_URL}#course`,
      name: "CIRCC – Certified Interventional Radiology Cardiovascular Coder",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      inLanguage: "en",
      provider: { "@id": "https://thoughtflows.in/#organization" },
      teaches: trainingModules.map((m) => m.title),
      offers: {
        "@type": "Offer",
        price: "21000",
        priceCurrency: "INR",
        category: "Paid",
      },
      hasCourseInstance: [
        { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "P45D" },
        { "@type": "CourseInstance", courseMode: "Onsite", courseWorkload: "P45D" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thoughtflows.in/" },
        { "@type": "ListItem", position: 2, name: "CIRCC Certification Training", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((f) => ({
        "@type": "Question",
        name: f.q.replace(/^\d+\.\s*/, ""),
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

/* ---------------- Page ---------------- */

const CIRCC = () => {
  const { setIsOpen } = useContext(PopupContext);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const activeModule = trainingModules[openModule] || trainingModules[0];

  const EnquireButton = ({ className = "rcx-btn rcx-btn-amber" }) => (
    <button type="button" onClick={() => setIsOpen(true)} className={className}>
      Enquire Now <ArrowUpRight className="w-4 h-4" />
    </button>
  );

  const CtaBand = ({ title, text }) => (
    <div className="ccx-cta">
      <div>
        {title && <h3 className="rcx-h3 ccx-cta-title">{title}</h3>}
        {text && <p>{text}</p>}
      </div>
      <EnquireButton />
    </div>
  );

  const renderModuleDetail = (mod) => (
    <div className="rcx-eob">
      <div className="rcx-eob-head">
        <span className="rcx-mono">MODULE {String(mod.num).padStart(2, "0")} OF {trainingModules.length}</span>
      </div>
      <h3 className="rcx-h3">Module {mod.num}: {mod.title}</h3>
      <ol className="rcx-eob-lines">
        {mod.topics.map((topic, t) => (
          <li key={t}>
            <span className="rcx-mono rcx-eob-ln">{String(t + 1).padStart(2, "0")}</span>
            <span className="rcx-eob-topic">{topic}</span>
            <Check className="rcx-eob-check" aria-hidden="true" />
          </li>
        ))}
      </ol>
      <div className="rcx-eob-progress" aria-hidden="true">
        <span style={{ width: `${(mod.num / trainingModules.length) * 100}%` }} />
      </div>
    </div>
  );

  return (
    <div className="rcm-page rcx ccx">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={photos.hero} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      {/* ============ 1. HERO ============ */}
      <div className="rcm-top-backdrop">
        <section className="rcm-banner-wrap">
          <img
            src={photos.hero}
            alt="ThoughtFlows CIRCC training classroom"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="rcm-banner-overlay absolute inset-0" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-12 md:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-white">
            <div className="lg:w-7/12">
              <div className="text-xs sm:text-sm uppercase tracking-widest text-[#7ee3ec] font-semibold mb-1">
                LEARN WITH AI-INTEGRATED
              </div>
              <p className="text-lg sm:text-xl text-white/95 font-medium mb-3">
                Medical Coding Curriculum
              </p>

              <h1 className="rcm-h1 text-3xl sm:text-5xl text-white uppercase mb-6">
                CIRCC – Certified Interventional Radiology Cardiovascular Coder
              </h1>

              <div className="flex flex-wrap items-stretch gap-6 sm:gap-8 mb-7">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/80 mb-1">Training</div>
                  <div className="text-xl sm:text-2xl font-bold text-white">45-Day</div>
                </div>
                <div className="rcm-specs-divider pl-6 sm:pl-8">
                  <div className="text-xs uppercase tracking-wider text-white/80 mb-1">Mode</div>
                  <div className="text-xl sm:text-2xl font-bold text-white">Online &amp; Offline</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#f59e0b] hover:bg-[#d97706] text-[#062447] font-semibold shadow-lg border-0 transition-colors"
              >
                ENQUIRE NOW
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:w-4/12 flex lg:justify-end w-full">
              <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-white text-[#097D8A] p-4 flex flex-col items-center justify-center text-center shadow-2xl border-4 border-[#7ee3ec]">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#f59e0b]">ThoughtFlows</span>
                <span className="text-3xl font-bold text-[#062447] leading-tight my-1">45 Days</span>
                <span className="text-xs font-semibold text-[#0f172a] leading-tight">
                  Structured 12-Module
                  <br />
                  Curriculum
                </span>
                <span className="mt-2 px-3 py-0.5 rounded-full bg-[#097D8A] text-white text-[10px] font-semibold uppercase tracking-wider">
                  AAPC CIRCC
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ 2. COURSE AT A GLANCE ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-overview-head ccx-overview">
          <div>
            <h2 className="rcx-h2">CIRCC Course at a Glance</h2>
            <p className="rcx-lead">CIRCC – Certified Interventional Radiology Cardiovascular Coder</p>
          </div>
          <div className="rcx-receipt">
            <div className="rcx-receipt-row ccx-receipt-head"><span>Course Details</span><span>Information</span></div>
            {courseGlance.map(([k, v], i) => (
              <div key={k} className={`rcx-receipt-row ${i === courseGlance.length - 1 ? "rcx-receipt-total" : ""}`}>
                <span>{k}</span><b>{v}</b>
              </div>
            ))}
          </div>
        </div>
        <CtaBand title="Ready to take the next step in advanced specialty coding?" />
      </section>

      {/* ============ 3. WHAT IS CIRCC ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-what">
            <div className="rcx-what-visual">
              <div className="rcx-what-main">
                <img src={photos.liveClass} alt="Trainer-led CIRCC class at ThoughtFlows" />
              </div>
            </div>
            <div className="rcx-what-copy">
              <h2 className="rcx-h2">What Is CIRCC Certification?</h2>
              <p className="rcx-lead">
                The CIRCC (Certified Interventional Radiology Cardiovascular Coder) credential is
                offered by the AAPC (American Academy of Professional Coders). It is an advanced
                specialty certification for coders interested in coding more complex
                interventional radiology, vascular and cardiovascular procedures.
              </p>
              <p>
                Coders in these fields need to have in-depth knowledge of the procedures and the
                documentation created to describe them. The Certified Interventional Radiology
                Cardiovascular Coder course helps coders develop the additional knowledge and
                skills needed to understand and code these complex procedures.
              </p>
            </div>
          </div>

          <div className="rcx-duties ccx-two-boards">
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h2 className="rcx-h2 rcx-h2-sm">Why Pursue CIRCC Certification?</h2>
              <p>
                There are many reasons coders may want to get CIRCC certification. With more
                experience, some coders may want to code in areas other than general coding. CIRCC
                certification can help coders develop knowledge in the following areas:
              </p>
              <ul className="rcx-ruled">
                {pursueReasons.map((item, i) => (
                  <li key={i}><span className="rcx-tick"><Check /></span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h2 className="rcx-h2 rcx-h2-sm">What Makes These Coding Assignments Challenging?</h2>
              <p>
                There are many difficulties coders may encounter when coding more advanced
                procedures in the cardiovascular system, including:
              </p>
              <ul className="rcx-ruled">
                {challenges.map((item, i) => (
                  <li key={i}><span className="rcx-tick"><Check /></span>{item}</li>
                ))}
              </ul>
              <p className="ccx-after-list">
                Participating in CIRCC education can help coders acquire the knowledge needed to
                code these types of procedures more effectively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. CPC vs CCC vs CIRCC ============ */}
      <section className="rcx-section rcx-photo-bg rcx-photo-cream" style={bgPhoto(photos.boardroom)}>
        <div className="rcx-wrap">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="rcx-h2">Understanding the Difference Between CPC, CCC and CIRCC Certifications</h2>
            <p className="rcx-lead">
              AAPC offers specialty credentials designed for different areas of medical coding.
              Understanding their focus can help coding professionals identify which certification
              aligns with their experience and career interests.
            </p>
          </div>

          <div className="ccx-table-wrap">
            <table className="ccx-table">
              <thead>
                <tr>
                  <th>Certification</th>
                  <th>Full Name</th>
                  <th>Primary Focus</th>
                </tr>
              </thead>
              <tbody>
                {certComparison.map((row) => (
                  <tr key={row.cert} className={row.cert === "CIRCC" ? "is-highlight" : ""}>
                    <td><span className="ccx-cert-pill">{row.cert}</span></td>
                    <td>{row.name}</td>
                    <td>{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="ccx-right">
            <h3 className="rcx-h2 rcx-h2-sm">Which Certification Is Right For You?</h3>
            <div className="ccx-right-grid">
              {rightForYou.map((r) => {
                const Icon = r.icon;
                return (
                  <div key={r.cert} className="rcx-reason">
                    <span className="rcx-reason-icon"><Icon /></span>
                    <div>
                      <h3 className="rcx-h3">{r.cert}</h3>
                      <p>{r.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rcx-cert-note">
            <BadgeCheck />
            <p>
              <b>Further Your Specialty With CIRCC</b>
              <br />
              Coders interested in vascular and other interventional radiology procedures should
              consider obtaining the CIRCC credential.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 5. WHO NEEDS CIRCC ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-ticket">
            <div className="rcx-ticket-main">
              <h2 className="rcx-h2">Who Needs CIRCC Certification?</h2>
              <p>
                Certified Interventional Radiology Cardiovascular Coder training is designed for
                medical coding professionals who wish to specialise in coding interventional
                radiology, vascular and cardiovascular procedures.
              </p>
              <p className="ccx-list-intro">The following professionals may benefit from this training:</p>
              <ul className="rcx-ticket-list">
                {whoNeeds.map((p, i) => (
                  <li key={i}><CheckCircle2 /> <span><b>{p.label}:</b> {p.text}</span></li>
                ))}
              </ul>
            </div>
            <div className="rcx-ticket-stub">
              <span className="rcx-mono rcx-stub-admit">CIRCC</span>
              <span className="rcx-stub-course">45-Day Training</span>
              <img src={photos.smallGroup} alt="Medical coding professionals training for CIRCC" />
              <EnquireButton className="rcx-btn rcx-btn-amber rcx-btn-block" />
            </div>
          </div>

          <div className="rcx-clipboard ccx-prep">
            <span className="rcx-clip" aria-hidden="true" />
            <h2 className="rcx-h2 rcx-h2-sm">Recommended Preparation</h2>
            <p>Students should have the following before taking this class:</p>
            <ul className="rcx-ruled">
              {preparation.map((item, i) => (
                <li key={i}><span className="rcx-tick"><Check /></span>{item}</li>
              ))}
            </ul>
            <p className="ccx-note">
              <b>Note:</b> CIRCC is an advanced specialty certification. Some medical coding
              experience is beneficial when learning the material covered in the exam.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 6. 12 MODULES ============ */}
      <section className="rcx-section" id="circc-all-modules">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <h2 className="rcx-h2">CIRCC Training Has 12 Modules</h2>
            </div>
            <p className="rcx-lead">
              The Certified Interventional Radiology Cardiovascular Coder course at ThoughtFlows
              covers 12 modules focusing on interventional radiology procedures, vascular and
              cardiovascular coding. Each module includes relevant coding concepts, procedure
              details and documentation examples.
            </p>
          </div>

          <div className="rcx-ledger">
            <ul className="rcx-ledger-list">
              {trainingModules.map((mod, idx) => {
                const isActive = openModule === idx;
                return (
                  <li key={mod.num}>
                    <button
                      type="button"
                      onClick={() => setOpenModule(idx)}
                      aria-expanded={isActive}
                      className={`rcx-ledger-row ${isActive ? "is-active" : ""}`}
                    >
                      <span className="rcx-mono rcx-ledger-num">{String(mod.num).padStart(2, "0")}</span>
                      <span className="rcx-ledger-title">Module {mod.num}: {mod.title}</span>
                      <span className="rcx-ledger-dots" aria-hidden="true" />
                      <span className="rcx-mono rcx-ledger-count">{mod.topics.length} topics</span>
                    </button>
                    {isActive && <div className="rcx-ledger-inline">{renderModuleDetail(mod)}</div>}
                  </li>
                );
              })}
            </ul>
            <div className="rcx-ledger-panel">{renderModuleDetail(activeModule)}</div>
          </div>

          <CtaBand text="Build specialised knowledge across 12 modules and prepare to take on the challenges of advanced interventional radiology and cardiovascular coding." />
        </div>
      </section>

      {/* ============ 7. STRUCTURED PREPARATION ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="rcx-h2">Structured Preparation for the CIRCC Exam</h2>
            <p className="rcx-lead">
              More than just knowledge is needed to obtain an advanced credential. Through
              ThoughtFlows' Certified Interventional Radiology Cardiovascular Coder training,
              participants engage in various activities, in addition to instruction, to assist them
              in preparing for the exam.
            </p>
          </div>
          <div className="rcx-folders ccx-folders-3">
            {examPrep.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="rcx-folder">
                  <span className="rcx-folder-tab rcx-mono">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="rcx-folder-icon" />
                  <h3 className="rcx-h3">{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              );
            })}
          </div>
          <CtaBand
            title="Increase Your CIRCC Knowledge Using ThoughtFlows"
            text="Participate in a 45-day training programme based on the CIRCC curriculum to expand your knowledge on this subject."
          />
        </div>
      </section>

      {/* ============ 8. WHY THOUGHTFLOWS ============ */}
      <section className="rcx-section">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <h2 className="rcx-h2">Improve Your Medical Coding Skills with ThoughtFlows</h2>
            </div>
            <p className="rcx-lead">
              When deciding on a school to attend to obtain an advanced coding certification, there
              are many factors to consider. ThoughtFlows offers various levels of coding instruction
              to assist with preparation to sit for an AAPC exam.
            </p>
          </div>
          <div className="rcx-bento">
            {whyThoughtFlows.map((item, idx) => {
              const Icon = item.icon;
              const isHero = idx === 0;
              return (
                <div key={idx} className={`rcx-bento-tile ${bentoTints[idx]} ${isHero ? "rcx-bento-hero rcx-bento-photo" : ""}`}>
                  {isHero && <img className="rcx-bento-img" src={photos.reception} alt="" aria-hidden="true" />}
                  <span className="rcx-squircle"><Icon /></span>
                  <h3 className="rcx-h3">{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
          <CtaBand text="Enroll in CIRCC training at ThoughtFlows to add this specialty to your coding repertoire." />
        </div>
      </section>

      {/* ============ 9. EXAM ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap">
          <div className="rcx-overview-head ccx-overview">
            <div>
              <h2 className="rcx-h2">Get ready to take the AAPC CIRCC exam</h2>
              <p className="rcx-lead">
                The CIRCC exam is given by the American Academy of Professional Coders. It tests a
                person's knowledge of coding and use of CPT and HCPCS Level II codes, as they relate
                to interventional radiology and cardiovascular procedures.
              </p>
            </div>
            <div className="rcx-receipt">
              <p className="rcx-mono rcx-receipt-title">CIRCC EXAM FORMAT</p>
              <div className="rcx-receipt-row ccx-receipt-head"><span>Examination Details</span><span>Information</span></div>
              {examFormat.map(([k, v], i) => (
                <div key={k} className={`rcx-receipt-row ${i === examFormat.length - 1 ? "rcx-receipt-total" : ""}`}>
                  <span>{k}</span><b>{v}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="rcx-duties ccx-two-boards">
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h3 className="rcx-h2 rcx-h2-sm">Approved Examination References</h3>
              <p>Candidates may use the following material while taking the CIRCC exam:</p>
              <ul className="rcx-ruled">
                {examReferences.map((item, i) => (
                  <li key={i}><span className="rcx-tick"><Check /></span>{item}</li>
                ))}
              </ul>
              <p className="ccx-after-list">
                Prior to taking the exam, candidates should check AAPC's current exam instructions to
                see which editions of these materials are acceptable.
              </p>
            </div>
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h3 className="rcx-h2 rcx-h2-sm">Maintaining Your CIRCC Credential</h3>
              <p>To keep the CIRCC credential, certified individuals have to:</p>
              <ul className="rcx-ruled">
                {maintainCredential.map((item, i) => (
                  <li key={i}><span className="rcx-tick"><Check /></span>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <CtaBand text="Use ThoughtFlows to help you prepare for the AAPC CIRCC exam." />
        </div>
      </section>

      {/* ============ 10. CAREERS ============ */}
      <section className="rcx-section">
        <div className="rcx-wrap rcx-careers">
          <div className="rcx-careers-photo">
            <img src={photos.team} alt="Medical coding professionals at work" />
            <div className="rcx-careers-sticker">
              <Briefcase />
              <span>Possible careers<br />to consider</span>
            </div>
          </div>
          <div>
            <h2 className="rcx-h2">Explore Some Specialised Career Options in Medical Coding</h2>
            <p className="rcx-lead">
              Some medical coders may find it useful to have in-depth knowledge of various
              interventional radiology and cardiovascular procedures when coding the medical records
              of patients undergoing these procedures.
            </p>
            <p className="ccx-para">Coders who have this knowledge may wish to obtain CIRCC certification.</p>

            <h3 className="rcx-h3 ccx-sub">Possible careers to consider</h3>
            <p>People with coding experience and knowledge in these areas may be interested in some of the following positions.</p>
            <div className="rcx-badges">
              {careerRoles.map((item, idx) => (
                <div key={idx} className="rcx-badge">
                  <span className="rcx-badge-slot" aria-hidden="true" />
                  <h3 className="rcx-h3">{item.role}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="rcx-cert-note">
              <BadgeCheck />
              <p>
                <b>Career Opportunities in India</b>
                <br />
                Some medical coding and revenue cycle management (RCM) companies in India provide
                services to healthcare providers and facilities, both in India and the U.S.
                <br />
                People with CIRCC certification, and relevant experience, may be able to find work
                coding more specialized areas of radiology, vascular, and cardiovascular procedures.
              </p>
            </div>
          </div>
        </div>
        <div className="rcx-wrap">
          <CtaBand
            title="Increase Your Coding Knowledge with CIRCC"
            text="Additional training in more complex coding areas would allow you to expand the types of coding work you are qualified to do."
          />
        </div>
      </section>

      {/* ============ 11. FAQ ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap rcx-faq">
          <aside className="rcx-faq-side">
            <span className="rcx-kicker">Frequently Asked Questions</span>
            <h2 className="rcx-h2">Frequently Asked Questions About CIRCC Training</h2>
          </aside>
          <div className="rcx-faq-list">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className={`rcx-q ${isOpen ? "is-open" : ""}`}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : idx)} aria-expanded={isOpen}>
                    <span>{faq.q}</span>
                    <span className="rcx-q-icon">{isOpen ? <Minus /> : <Plus />}</span>
                  </button>
                  {isOpen && (
                    <div className="rcx-a">
                      <span className="rcx-a-avatar rcx-mono">TF</span>
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CIRCC;
