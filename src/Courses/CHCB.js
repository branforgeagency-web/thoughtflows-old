import React, { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowUpRight,
  Plus,
  Minus,
  GraduationCap,
  CheckCircle2,
  Award,
  BookOpen,
  Check,
  BadgeCheck,
  ClipboardList,
  FileSearch,
  Stethoscope,
  ListOrdered,
  BedDouble,
  Scale,
  Globe2,
  FileText,
  Users,
  Languages,
  Building2,
  Landmark,
} from "lucide-react";
import { PopupContext } from "../context/PopupContext";
import { mediaUrl } from "../config/media";
import "./RCM.css";
import "./CIRCC.css";
import "./CHCB.css";

const PAGE_URL = "https://www.thoughtflows.in/chcb";
const PAGE_TITLE = "CHC-B Certification Training | ThoughtFlows Academy";
const PAGE_DESCRIPTION =
  "Explore the Certified Hospital Coder – Brazil (CHC-B) course at ThoughtFlows. Learn Brazilian hospital coding, CID-10, TUSS and SIGTAP through structured training.";

const interior = (p) => mediaUrl(`images/Interiors/${p}`);
const photos = {
  hero: interior("kochi/kochi-photo-04.jpg"),
  liveClass: interior("svm/svm-photo-06.jpg"),
  smallGroup: interior("gvm/gvm-photo-01.jpg"),
  boardroom: interior("kochi/kochi-photo-02.jpg"),
  reception: interior("hopes/hopes-photo-06.jpg"),
};

/* ---------------- Content (as supplied) ---------------- */

const courseHighlights = [
  ["Certification", "Certified Hospital Coder – Brazil (CHC-B)"],
  ["Training Mode", "Online & Offline"],
  ["Training Language", "English"],
  ["Curriculum", "12 Learning Modules"],
  ["Coding Systems", "CID-10, TUSS and SIGTAP"],
  ["Practical Learning", "Hospital Coding Concepts and Case-Based Learning"],
  ["Exam Preparation", "CHC-B Certification Exam Preparation"],
];

const exploreAreas = [
  "Brazilian public and private healthcare systems.",
  "CID-10 diagnosis classification.",
  "TUSS and SIGTAP procedure coding systems.",
  "Brazilian hospital documentation practices.",
  "Inpatient medical and surgical coding concepts.",
  "Hospital coding quality, ethics and data privacy.",
];

const healthcareTypes = [
  {
    title: "SUS (Sistema Único de Saúde)",
    text: "Brazil's public health care system, which provides health care to the population.",
    icon: Landmark,
  },
  {
    title: "Private Health Care",
    text: "Health care provided by private facilities and through people's private health insurance.",
    icon: Building2,
  },
];

const eligible = [
  "Medical coders wanting to expand their coding knowledge beyond what they currently do.",
  "Personnel in hospitals involved in billing who would like to learn more about diagnosis coding and hospital coding.",
  "Graduates of health information management programs.",
  "People involved in improving the quality of clinical documentation in a hospital to better facilitate and ensure accurate coding.",
  "Nurses and other health care professionals interested in learning more about medical documentation and coding.",
  "People with a background in the life sciences interested in learning medical terminology and hospital coding.",
];

const trainingModules = [
  { num: 1, title: "Brazilian Health Care System", desc: "Types of health care facilities in Brazil, both public and private." },
  { num: 2, title: "Medical Terminology, Anatomy and Physiology", desc: "Terminology and structures of the body. Some of this terminology will be in Portuguese." },
  { num: 3, title: "Pathophysiology and Pharmacology", desc: "Diseases and changes in the body that result from disease. Some pharmacology related topics will also be covered." },
  { num: 4, title: "Hospital Records and the Information They Contain", desc: "The hospital records used in coding and the information they contain." },
  { num: 5, title: "Diagnosis Classification Using CID-10", desc: "Module 5 covers diagnosis classification using CID-10. You will learn the structure of the index and tabular list, and the rules for assigning codes." },
  { num: 6, title: "Principal and Other Diagnoses", desc: "Module 6 explains how to determine the principal diagnosis, and other diagnoses, to be included on the patient’s record." },
  { num: 7, title: "Procedure Classification Systems", desc: "Module 7 introduces you to some of the procedure classification systems used to assign codes to procedures performed in both SUS and private sector facilities in Brazil. Basic procedure coding concepts are also explained." },
  { num: 8, title: "Applying Coding Principles and Guidelines", desc: "In Module 8, you will apply some of the coding principles and guidelines covered in earlier modules to assign codes to procedures and diagnoses documented in patient’s health records." },
  { num: 9, title: "Payer Requirements and Hospital Billing", desc: "Module 9 describes some of the processes and requirements of various payers with regard to a hospital’s billing for the services it provides to patients." },
  { num: 10, title: "Legal and Ethical Obligations of Coders", desc: "Module 10 discusses some of the legal and ethical obligations of coders with respect to the documentation and other patient information they use to assign codes." },
  { num: 11, title: "Coding Exercises", desc: "Module 11 consists of various coding exercises using excerpts of patient health records. Through these exercises, you will practice some of the coding concepts and guidelines covered in the previous modules." },
  { num: 12, title: "CHC-B Exam Preparation", desc: "The last module is to assist you in preparing to write the CHC-B certification exam." },
];

const skills = [
  { title: "Clinical Document Review", desc: "You will learn to locate and interpret the necessary information in a patient's record to code.", icon: FileSearch },
  { title: "Diagnosis Classification", desc: "Using the Brazilian version of ICD-10, you will learn how to assign codes to a patient's diagnoses.", icon: Stethoscope },
  { title: "Procedure Coding", desc: "You will learn to use the TUSS and SIGTAP procedure coding systems.", icon: ClipboardList },
  { title: "Diagnosis Sequencing", desc: "Using the information in the patient's record and applicable coding rules, you will determine which diagnosis to code first, and which are additional diagnoses.", icon: ListOrdered },
  { title: "Inpatient Coding", desc: "You will look at various aspects of coding in the hospital setting.", icon: BedDouble },
  { title: "Coding Rules and Regulations", desc: "You will learn about, and be expected to follow, the various laws and regulations affecting coding and the privacy of a patient's health information.", icon: Scale },
];

const whyThoughtFlows = [
  { title: "Structured Curriculum", desc: "Learn through a programme organised into 12 modules covering Brazilian healthcare and hospital coding concepts.", icon: BookOpen },
  { title: "Country-Specific Learning", desc: "Explore CID-10, TUSS and SIGTAP within the Brazilian healthcare context.", icon: Globe2 },
  { title: "Clinical Documentation Focus", desc: "Understand the role of hospital records and clinical documentation in coding.", icon: FileText },
  { title: "Practical Case Discussions", desc: "Connect coding concepts with hospital-based examples and case scenarios.", icon: Users },
  { title: "Guided Exam Preparation", desc: "Review key learning areas as part of your CHC-B certification preparation.", icon: Award },
];
const bentoTints = ["rcx-tint-teal", "rcx-tint-cream", "rcx-tint-sky", "rcx-tint-mint", "rcx-tint-cream"];

const examVerify = [
  "Exam eligibility and registration requirements.",
  "Examination format and duration.",
  "Examination language.",
  "Permitted reference materials.",
  "Examination fee and available testing options.",
  "Credential maintenance and renewal requirements.",
];

const courseDetails = [
  ["Course", "Certified Hospital Coder – Brazil (CHC-B)"],
  ["Training Mode", "Online and Offline"],
  ["Training Language", "English"],
  ["Curriculum", "12 learning modules"],
  ["Practical Learning", "Hospital coding concepts and case-based learning"],
  ["Course Duration", "Contact our team for the current batch schedule."],
  ["Course Fee", "Enquire for the latest fee details."],
];

const faqItems = [
  { q: "1. What is CHC-B?", a: "CHC-B stands for Certified Hospital Coder – Brazil. It is a certification offered by AAPC for coders who work in hospitals in Brazil." },
  { q: "2. What subjects are included in the CHC-B course?", a: "Some of the topics covered in the course are the Brazilian health care system, medical terminology, documentation used by health care facilities in Brazil, CID-10 diagnosis codes, TUSS and SIGTAP, and inpatient coding. Time is also spent on coding quality and preparing for the exam." },
  { q: "3. How is CHC-B different from CPC and CIC?", a: "CPC and CIC are based on coding rules and guidelines of the health care system in the United States. CHC-B is based on rules and guidelines of the health care system in Brazil." },
  { q: "4. Who would benefit from taking the Certified Hospital Coder – Brazil course?", a: "People in various fields of health care, including, but not limited to, medical coders, billers in hospitals, graduates of health information management programs, and nurses, may find the information in this course useful." },
  { q: "5. Is it necessary to speak Portuguese to obtain the CHC-B certification?", a: "Since much of the documentation used by health care facilities in Brazil is in Portuguese, and the medical terminology used is also in Portuguese, it would be difficult to successfully complete the certification process without some knowledge of the language. Candidates should check AAPC's requirements to see if there are any other language requirements they must meet." },
  { q: "6. In what formats does ThoughtFlows offer CHC-B training?", a: "Training is offered both online and in a classroom setting by ThoughtFlows. Instruction is in English." },
  { q: "7. Will completing ThoughtFlows' CHC-B training allow me to take the certification exam?", a: "No. ThoughtFlows prepares students to take the exam to obtain AAPC certification, but does not award the certification." },
  { q: "8. What types of jobs might someone with the CHC-B certification be qualified to do?", a: "Some possibilities include, but are not limited to, coding inpatient records in a hospital, and working in other areas of health information management." },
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
      name: "Certified Hospital Coder – Brazil (CHC-B)",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      inLanguage: "en",
      provider: { "@id": "https://thoughtflows.in/#organization" },
      teaches: trainingModules.map((m) => m.title),
      hasCourseInstance: [
        { "@type": "CourseInstance", courseMode: "Online" },
        { "@type": "CourseInstance", courseMode: "Onsite" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thoughtflows.in/" },
        { "@type": "ListItem", position: 2, name: "CHC-B Certification Training", item: PAGE_URL },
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

const CHCB = () => {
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
      <h3 className="rcx-h3">Module {mod.num} – {mod.title}</h3>
      <p className="chb-module-desc">{mod.desc}</p>
      <div className="rcx-eob-progress" aria-hidden="true">
        <span style={{ width: `${(mod.num / trainingModules.length) * 100}%` }} />
      </div>
    </div>
  );

  return (
    <div className="rcm-page rcx ccx chb">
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
            alt="ThoughtFlows CHC-B hospital coding training classroom"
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
                Certified Hospital Coder – Brazil (CHC-B)
              </h1>

              <div className="flex flex-wrap items-stretch gap-6 sm:gap-8 mb-7">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/80 mb-1">Mode</div>
                  <div className="text-xl sm:text-2xl font-bold text-white">Online &amp; Offline</div>
                </div>
                <div className="rcm-specs-divider pl-6 sm:pl-8">
                  <div className="text-xs uppercase tracking-wider text-white/80 mb-1">Curriculum</div>
                  <div className="text-xl sm:text-2xl font-bold text-white">12 Modules</div>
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
                <span className="text-3xl font-bold text-[#062447] leading-tight my-1">12 Modules</span>
                <span className="text-xs font-semibold text-[#0f172a] leading-tight">
                  CID-10, TUSS
                  <br />
                  and SIGTAP
                </span>
                <span className="mt-2 px-3 py-0.5 rounded-full bg-[#097D8A] text-white text-[10px] font-semibold uppercase tracking-wider">
                  AAPC CHC-B
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ 2. COURSE HIGHLIGHTS ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-overview-head ccx-overview">
          <div>
            <h2 className="rcx-h2">CHC-B Course Highlights</h2>
            <p className="rcx-lead">Certified Hospital Coder – Brazil (CHC-B)</p>
          </div>
          <div className="rcx-receipt">
            <div className="rcx-receipt-row ccx-receipt-head"><span>Course Details</span><span>Information</span></div>
            {courseHighlights.map(([k, v], i) => (
              <div key={k} className={`rcx-receipt-row ${i === courseHighlights.length - 1 ? "rcx-receipt-total" : ""}`}>
                <span>{k}</span><b>{v}</b>
              </div>
            ))}
          </div>
        </div>
        <CtaBand title="Interested in learning Brazilian hospital coding?" />
      </section>

      {/* ============ 3. WHAT IS CHC-B ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-what">
            <div className="rcx-what-visual">
              <div className="rcx-what-main">
                <img src={photos.liveClass} alt="Trainer-led CHC-B class at ThoughtFlows" />
              </div>
            </div>
            <div className="rcx-what-copy">
              <h2 className="rcx-h2">What Is CHC-B Certification?</h2>
              <p className="rcx-lead">
                The Certified Hospital Coder – Brazil (CHC-B) is an AAPC credential focused on
                hospital medical coding within Brazil's healthcare system.
              </p>
              <p>
                Unlike coding programmes that focus on the US healthcare environment, CHC-B
                introduces learners to Brazil-specific hospital coding practices, including clinical
                documentation, diagnosis classification, procedure coding and inpatient coding
                workflows.
              </p>
              <p>
                The Certified Hospital Coder Brazil course covers important coding concepts and
                systems used in the Brazilian healthcare environment, including CID-10, TUSS and
                SIGTAP.
              </p>
            </div>
          </div>

          <div className="rcx-duties ccx-two-boards">
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h2 className="rcx-h2 rcx-h2-sm">Why Explore CHC-B Certification?</h2>
              <p>
                CHC-B provides an opportunity to understand a different healthcare coding environment
                and develop knowledge in areas such as:
              </p>
              <ul className="rcx-ruled">
                {exploreAreas.map((item, i) => (
                  <li key={i}><span className="rcx-tick"><Check /></span>{item}</li>
                ))}
              </ul>
              <p className="ccx-after-list">
                This knowledge can help medical coding professionals broaden their understanding
                beyond the coding systems they currently work with.
              </p>
            </div>
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h2 className="rcx-h2 rcx-h2-sm">Understanding Brazil's Healthcare System</h2>
              <p>
                Brazil has both public and private health care. Publicly funded health care is
                provided through the SUS, and private health care is provided by various hospitals,
                clinics, and through people's private health insurance.
              </p>
              <p>
                From a hospital coding standpoint, it's useful to have some knowledge of these
                different types of health care in Brazil.
              </p>
              <div className="chb-system-list">
                {healthcareTypes.map((h) => {
                  const Icon = h.icon;
                  return (
                    <div key={h.title} className="rcx-reason">
                      <span className="rcx-reason-icon"><Icon /></span>
                      <div>
                        <h3 className="rcx-h3">{h.title}</h3>
                        <p>{h.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="ccx-after-list">
                The CHC-B course covers the documentation, diagnosis, and procedure coding used in
                these various health care settings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. WHO IS ELIGIBLE ============ */}
      <section className="rcx-section">
        <div className="rcx-wrap">
          <div className="rcx-ticket">
            <div className="rcx-ticket-main">
              <h2 className="rcx-h2">Who Is Eligible to Take the CHC-B Course?</h2>
              <p>
                People interested in medical coding of hospital records in Brazil may find value in
                taking the Certified Hospital Coder Brazil course.
              </p>
              <p className="ccx-list-intro">The course would be of interest to:</p>
              <ul className="rcx-ticket-list">
                {eligible.map((p, i) => (
                  <li key={i}><CheckCircle2 /> <span>{p}</span></li>
                ))}
              </ul>
            </div>
            <div className="rcx-ticket-stub">
              <span className="rcx-mono rcx-stub-admit">CHC-B</span>
              <span className="rcx-stub-course">12-Module Training</span>
              <img src={photos.smallGroup} alt="Learners training for CHC-B hospital coding" />
              <EnquireButton className="rcx-btn rcx-btn-amber rcx-btn-block" />
            </div>
          </div>

          <p className="ccx-note chb-note">
            It would be beneficial, but not essential, to have some background in the health or life
            sciences, and some knowledge of medical terminology, prior to taking this course. It
            would also be of great help in coding Brazilian hospital records to be able to read
            Portuguese.
          </p>
        </div>
      </section>

      {/* ============ 5. 12 MODULES ============ */}
      <section className="rcx-section rcx-band-ice" id="chcb-all-modules">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <h2 className="rcx-h2">CHC-B Course Curriculum</h2>
            </div>
            <p className="rcx-lead">
              ThoughtFlows offers a 12-module course to teach students the skills and knowledge to
              code hospital records in Brazil. Topics covered include various aspects of the health
              care system and delivery of care in Brazil, as well as more specific coding-related
              topics.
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
                      <span className="rcx-ledger-title">Module {mod.num} – {mod.title}</span>
                      <span className="rcx-ledger-dots" aria-hidden="true" />
                    </button>
                    {isActive && <div className="rcx-ledger-inline">{renderModuleDetail(mod)}</div>}
                  </li>
                );
              })}
            </ul>
            <div className="rcx-ledger-panel">{renderModuleDetail(activeModule)}</div>
          </div>

          <CtaBand text="Enroll in this 12-module course to begin your journey to becoming a certified coder in Brazil." />
        </div>
      </section>

      {/* ============ 6. SKILLS ============ */}
      <section className="rcx-section">
        <div className="rcx-wrap">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="rcx-h2">Skills You Will Develop Through CHC-B Training</h2>
            <p className="rcx-lead">
              While taking CHC-B you will learn various aspects of hospital coding in Brazil
              including the following:
            </p>
          </div>
          <div className="rcx-folders ccx-folders-3 chb-folders">
            {skills.map((f, i) => {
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

          <div className="rcx-cert-note">
            <Languages />
            <p>
              <b>Portuguese Language Support</b>
              <br />
              Some of the documentation you will be coding may be in Portuguese and contain
              Portuguese medical terms. Therefore, some knowledge of Portuguese is necessary to code
              in Brazil.
              <br />
              Throughout the CHC-B training, Portuguese medical terms are introduced and explained in
              relation to the coding concepts being taught.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 7. WHY THOUGHTFLOWS ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <h2 className="rcx-h2">Why Choose ThoughtFlows for CHC-B Training?</h2>
            </div>
            <div>
              <p className="rcx-lead">
                Choosing a suitable Certified Hospital Coder Brazil institute is an important step
                when preparing to learn a country-specific coding system.
              </p>
              <p className="rcx-lead">
                At ThoughtFlows Medical Coding Academy, the CHC-B programme introduces learners to
                Brazilian hospital medical coding through a structured learning approach.
              </p>
            </div>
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
          <CtaBand text="Learn Brazilian hospital coding concepts with ThoughtFlows." />
        </div>
      </section>

      {/* ============ 8. EXAM INFO + COURSE DETAILS ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap">
          <div className="rcx-duties ccx-two-boards">
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h2 className="rcx-h2 rcx-h2-sm">CHC-B Certification Exam Information</h2>
              <p>
                The Certified Hospital Coder – Brazil (CHC-B) is listed in AAPC's international
                certification directory.
              </p>
              <p>
                Learners interested in earning the CHC-B credential should review the latest official
                AAPC examination requirements before registering.
              </p>
              <p className="ccx-list-intro">Important details to verify include:</p>
              <ul className="rcx-ruled">
                {examVerify.map((item, i) => (
                  <li key={i}><span className="rcx-tick"><Check /></span>{item}</li>
                ))}
              </ul>
              <p className="ccx-note">
                ThoughtFlows CHC-B training covers the course curriculum and certification
                preparation. Completing the training programme and earning the AAPC credential are
                separate steps. The credential is awarded upon meeting AAPC's certification
                requirements.
              </p>
            </div>

            <div>
              <h2 className="rcx-h2 rcx-h2-sm">CHC-B Course Details</h2>
              <p className="chb-details-intro">
                Explore the CHC-B training programme at ThoughtFlows Medical Coding Academy.
              </p>
              <div className="rcx-receipt">
                <div className="rcx-receipt-row ccx-receipt-head"><span>Course Details</span><span>Information</span></div>
                {courseDetails.map(([k, v], i) => (
                  <div key={k} className={`rcx-receipt-row ${i === courseDetails.length - 1 ? "rcx-receipt-total" : ""}`}>
                    <span>{k}</span><b>{v}</b>
                  </div>
                ))}
              </div>
              <div className="rcx-cert-note">
                <BadgeCheck />
                <p>
                  For information about upcoming batches, training schedules and enrolment, contact
                  ThoughtFlows.
                </p>
              </div>
            </div>
          </div>

          <CtaBand title="Start your CHC-B preparation with ThoughtFlows" />
        </div>
      </section>

      {/* ============ 9. FAQ ============ */}
      <section className="rcx-section">
        <div className="rcx-wrap rcx-faq">
          <aside className="rcx-faq-side">
            <span className="rcx-kicker">FAQ</span>
            <h2 className="rcx-h2">Frequently Asked Questions</h2>
            <GraduationCap className="chb-faq-icon" aria-hidden="true" />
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

export default CHCB;
