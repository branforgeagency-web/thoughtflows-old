import React, { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Plus,
  Minus,
  Clock,
  GraduationCap,
  CheckCircle2,
  Award,
  Users,
  Briefcase,
  MapPin,
  FileCheck2,
  TrendingUp,
  Laptop,
  CalendarDays,
  Check,
  BadgeCheck,
  MessageCircle,
  Globe,
  Headphones,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PopupContext } from "../context/PopupContext";
import { mediaUrl } from "../config/media";
import rcmSaudiBannerImg from "../images/rcm/rcm-saudi-banner.jpg";
import rcmCareerImg from "../images/rcm/rcm-career.jpg";
import "./RCM.css";

const interior = (p) => mediaUrl(`images/Interiors/${p}`);
const photos = {
  liveClass: interior("svm/svm-photo-05.jpg"),
  smallGroup: interior("svm/svm-photo-08.jpg"),
  reception: interior("hopes/hopes-photo-06.jpg"),
  kochiRoom: interior("kochi/kochi-photo-02.jpg"),
};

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
      "@id": "https://thoughtflows.in/rcm-training-in-saudi-arabia#course",
      name: "RCM Training in Saudi Arabia – Live Online Programme",
      description:
        "Live online RCM training for learners in Saudi Arabia. Master claims, AR follow-up and denial management with expert trainers and career support.",
      url: "https://thoughtflows.in/rcm-training-in-saudi-arabia",
      inLanguage: "en",
      provider: { "@id": "https://thoughtflows.in/#organization" },
      educationalCredentialAwarded:
        "ThoughtFlows course completion certificate",
      coursePrerequisites:
        "Good command of English, basic computer skills and a stable internet connection. No medical background required.",
      teaches: [
        "Healthcare and Insurance Foundations",
        "Front-End Revenue Cycle",
        "Claims and Coding Essentials",
        "Back-End Revenue Cycle and Analytics",
        "HIPAA and healthcare compliance",
        "Accounts receivable follow-up",
        "Denial management and appeals",
      ],
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "Online",
          location: {
            "@type": "VirtualLocation",
            url: "https://thoughtflows.in/rcm-training-in-saudi-arabia",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://thoughtflows.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "RCM Training in Saudi Arabia",
          item: "https://thoughtflows.in/rcm-training-in-saudi-arabia",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I take RCM training in Saudi Arabia with ThoughtFlows?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our RCM training is delivered through live online classes, so you can join from anywhere in the Kingdom, including Riyadh, Jeddah, Dammam and Makkah.",
          },
        },
        {
          "@type": "Question",
          name: "Does ThoughtFlows have a centre in Saudi Arabia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. We have 15 training centres in India, and learners in Saudi Arabia attend our live online programme, taught by the same trainers to the same standards.",
          },
        },
        {
          "@type": "Question",
          name: "What time are the online classes in Saudi time?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Saudi Arabia is 2 hours 30 minutes behind India. Our counsellors will show you batch timings in Arabia Standard Time and help you pick one that fits your work schedule.",
          },
        },
        {
          "@type": "Question",
          name: "Is this course based on US or Saudi RCM?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The programme is built on US healthcare revenue cycle standards, which are widely used as the global benchmark. Core skills such as eligibility checks, claims, AR follow-up and denial management apply across healthcare systems.",
          },
        },
        {
          "@type": "Question",
          name: "Will this training help me get a job in Saudi Arabia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It gives you a strong RCM foundation that hospital revenue teams, insurers and RCM companies value. For roles in Saudi hospitals, adding knowledge of local standards such as ICD-10-AM, SBS and NPHIES will strengthen your profile.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need a medical background?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Graduates from any field can join. We cover medical terminology and healthcare basics from the start.",
          },
        },
        {
          "@type": "Question",
          name: "Will I receive a certificate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You'll receive a ThoughtFlows course completion certificate when you finish the programme.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer career support to learners in Saudi Arabia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You'll get resume building, interview preparation and career guidance, along with placement assistance through our hiring network.",
          },
        },
        {
          "@type": "Question",
          name: "How do I enrol from Saudi Arabia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Send us a message on WhatsApp at +91 93845 76852 or email info@thoughtflows.in. Our team will guide you through batch selection and enrolment online.",
          },
        },
      ],
    },
  ],
};

const heroBullets = [
  "Live virtual classrooms led by certified trainers",
  "Batch timings planned around Arabia Standard Time",
  "Practical training on claims, AR follow-up and denial management",
  "Learning backed by an academy with 15 training centres in India",
  "Career guidance and placement assistance after the course",
];

const saudiDrivers = [
  {
    range: "01 · Digital Platform",
    title: "A digital claims ecosystem.",
    content: (
      <>
        Insurance transactions between providers and insurers in the Kingdom now run through{" "}
        <a
          href="https://www.healthcareitnews.com/news/emea/understanding-nphies-ksas-health-information-exchange"
          target="_blank"
          rel="noopener noreferrer"
          className="rcx-textlink"
        >
          NPHIES
        </a>
        , the national health and insurance exchange platform. Hospitals need staff who understand clean claims, eligibility checks and rejection handling.
      </>
    ),
  },
  {
    range: "02 · Coverage Growth",
    title: "Growing insured population.",
    content: (
      <>
        Health insurance is{" "}
        <a
          href="https://www.lek.com/pt-br/node/14973"
          target="_blank"
          rel="noopener noreferrer"
          className="rcx-textlink"
        >
          mandatory for private-sector employees and expatriates
        </a>
        , which keeps claim volumes rising across hospitals and clinics.
      </>
    ),
  },
  {
    range: "03 · Market Expansion",
    title: "A market that is scaling up.",
    content: (
      <>
        One industry estimate values Saudi Arabia&apos;s healthcare RCM market at{" "}
        <a
          href="https://mobilityforesights.com/product/saudi-arabia-healthcare-revenue-cycle-management-market/"
          target="_blank"
          rel="noopener noreferrer"
          className="rcx-textlink"
        >
          USD 1.5 billion in 2026, rising to USD 2.9 billion by 2032
        </a>
        .
      </>
    ),
  },
  {
    range: "04 · Global Benchmark",
    title: "One skill set, two healthcare systems.",
    content: (
      <>
        Our programme is built on US healthcare RCM, the global benchmark for claims and reimbursement. Saudi providers use their own code sets, including{" "}
        <a
          href="https://tamimi.com/news/saudi-billing-system-coding-standards-updates-from-chi"
          target="_blank"
          rel="noopener noreferrer"
          className="rcx-textlink"
        >
          ICD-10-AM and the Saudi Billing System (SBS)
        </a>
        , but the core workflow is the same: verify, bill, follow up, resolve denials and get paid. The process thinking you build with us travels with you.
      </>
    ),
  },
];

const virtualClassroomFeatures = [
  {
    title: "Live, not pre-recorded.",
    desc: "Every session is taught in real time. Ask questions, discuss real cases and get feedback from your trainer as you learn.",
    icon: Laptop,
  },
  {
    title: "Timed for Arabia Standard Time.",
    desc: "Saudi Arabia is 2 hours 30 minutes behind India, so our evening batches in India fall in the late afternoon in the Kingdom, ideal after the working day.",
    icon: Clock,
  },
  {
    title: "Planned around the Saudi working week.",
    desc: "Share your schedule and our counsellors will help you choose a batch that fits around your Sunday-to-Thursday commitments.",
    icon: CalendarDays,
  },
  {
    title: "Learn from anywhere.",
    desc: "Join from home or the office on a laptop with a stable internet connection. Session recordings and study materials help you revise between classes.",
    icon: Globe,
  },
  {
    title: "Personal guidance.",
    desc: "A dedicated coordinator supports you from enrolment to course completion.",
    icon: Headphones,
  },
];

const curriculumStages = [
  {
    num: 1,
    title: "Stage 1: Healthcare and Insurance Foundations",
    summary: "Build the knowledge every RCM professional relies on.",
    topics: [
      "How healthcare providers, insurers and patients interact",
      "Insurance plan types, benefits and patient responsibility",
      "Medical terminology and body systems for non-clinical learners",
      "Privacy, ethics and compliance in healthcare data (HIPAA)",
    ],
  },
  {
    num: 2,
    title: "Stage 2: Front-End Revenue Cycle",
    summary: "Get claims right before they are ever submitted.",
    topics: [
      "Patient registration and demographic accuracy",
      "Insurance eligibility and benefits verification",
      "Prior authorization and referral management",
      "Coordination of benefits for patients with more than one insurer",
    ],
  },
  {
    num: 3,
    title: "Stage 3: Claims and Coding Essentials",
    summary: "Turn clinical services into clean, payable claims.",
    topics: [
      "Diagnosis and procedure coding basics (ICD-10-CM, CPT, HCPCS)",
      "Modifiers, medical necessity and coding-related errors",
      "Charge entry and claim preparation (CMS-1500, UB-04)",
      "Clearinghouse submission, edits and rejections",
    ],
  },
  {
    num: 4,
    title: "Stage 4: Back-End Revenue Cycle and Analytics",
    summary: "Recover revenue and measure performance.",
    topics: [
      "Payment posting from EOBs and ERAs",
      "Accounts receivable follow-up and payer communication",
      "Denial analysis, corrected claims and appeals",
      "RCM KPIs: days in AR, clean claim rate, denial rate, collection rate",
      "Capstone case studies and mock payer calls with trainer feedback",
    ],
  },
];

const careerOpportunities = [
  {
    role: "Hospital and clinic revenue teams",
    desc: "in claims, insurance approvals and billing",
  },
  {
    role: "Health insurance companies and third-party administrators (TPAs)",
    desc: "in claims processing and review",
  },
  {
    role: "RCM service providers and healthcare BPOs",
    desc: "supporting US and international clients",
  },
  {
    role: "Remote and offshore RCM roles",
    desc: "with global healthcare outsourcing companies",
  },
];

const thoughtFlowsAdvantages = [
  {
    title: "A proven track record.",
    desc: "More than 35,000 professionals trained and over 30,000 placed in healthcare roles.",
    icon: Users,
  },
  {
    title: "An established academy.",
    desc: "15 training centres across India, with the same curriculum and quality standards powering our online programme.",
    icon: MapPin,
  },
  {
    title: "Certified, industry-experienced trainers.",
    desc: "Learn from CPC-certified professionals who have worked on real healthcare revenue cycle accounts.",
    icon: Award,
  },
  {
    title: "Practical, case-based learning.",
    desc: "Work with real claim scenarios, denial cases and payer call simulations, not just theory.",
    icon: FileCheck2,
  },
  {
    title: "Career support that continues after class.",
    desc: "Resume building, interview preparation and placement assistance through our hiring network.",
    icon: Briefcase,
  },
];

const eligibilityProfiles = [
  "Graduates and young professionals starting their healthcare careers",
  "Nurses, pharmacists and allied health professionals moving into non-clinical roles",
  "Hospital front-office, reception and insurance desk staff ready to grow",
  "Accounts and finance professionals specialising in healthcare",
  "Expatriate professionals and family members in the Kingdom looking for flexible, remote-friendly careers",
];

const faqItems = [
  {
    q: "Can I take RCM training in Saudi Arabia with ThoughtFlows?",
    a: "Yes. Our RCM training is delivered through live online classes, so you can join from anywhere in the Kingdom, including Riyadh, Jeddah, Dammam and Makkah.",
  },
  {
    q: "Does ThoughtFlows have a centre in Saudi Arabia?",
    a: "No. We have 15 training centres in India, and learners in Saudi Arabia attend our live online programme, taught by the same trainers to the same standards.",
  },
  {
    q: "What time are the online classes in Saudi time?",
    a: "Saudi Arabia is 2 hours 30 minutes behind India. Our counsellors will show you batch timings in Arabia Standard Time and help you pick one that fits your work schedule.",
  },
  {
    q: "Is this course based on US or Saudi RCM?",
    a: "The programme is built on US healthcare revenue cycle standards, which are widely used as the global benchmark. Core skills such as eligibility checks, claims, AR follow-up and denial management apply across healthcare systems.",
  },
  {
    q: "Will this training help me get a job in Saudi Arabia?",
    a: "It gives you a strong RCM foundation that hospital revenue teams, insurers and RCM companies value. For roles in Saudi hospitals, adding knowledge of local standards such as ICD-10-AM, SBS and NPHIES will strengthen your profile.",
  },
  {
    q: "Do I need a medical background?",
    a: "No. Graduates from any field can join. We cover medical terminology and healthcare basics from the start.",
  },
  {
    q: "Will I receive a certificate?",
    a: "Yes. You'll receive a ThoughtFlows course completion certificate when you finish the programme.",
  },
  {
    q: "Do you offer career support to learners in Saudi Arabia?",
    a: "Yes. You'll get resume building, interview preparation and career guidance, along with placement assistance through our hiring network.",
  },
  {
    q: "How do I enrol from Saudi Arabia?",
    a: "Send us a message on WhatsApp at +91 93845 76852 or email info@thoughtflows.in. Our team will guide you through batch selection and enrolment online.",
  },
];

const relatedOffers = [
  {
    title: "Revenue Cycle Management (RCM) Course",
    duration: "11 Modules",
    mode: "Online · 15 India Centres",
    desc: "Complete US healthcare revenue cycle training covering billing, AR follow-up, and denial management.",
    path: "/revenue-cycle-management-course",
  },
  {
    title: "Certified Professional Biller (CPB)",
    duration: "AAPC Certification",
    mode: "Online · Offline Classroom",
    desc: "Specialize in US healthcare billing, claim submission, payer guidelines, and reimbursement.",
    path: "/cpb",
  },
  {
    title: "Certified Professional Coder (CPC)",
    duration: "AAPC Certification",
    mode: "Online · Offline Classroom",
    desc: "Master ICD-10-CM, CPT, and HCPCS Level II outpatient medical coding with AI-integrated practice.",
    path: "/cpc",
  },
];

const bentoPhotos = { 0: photos.reception, 4: photos.kochiRoom };
const bentoTints = ["rcx-tint-teal", "rcx-tint-cream", "rcx-tint-sky", "rcx-tint-mint", "rcx-tint-rose"];

const RCMSaudiArabia = () => {
  const { setIsOpen } = useContext(PopupContext);
  const [openStage, setOpenStage] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const activeStage = curriculumStages[openStage] || curriculumStages[0];

  const renderStageDetail = (stage) => (
    <div className="rcx-eob">
      <div className="rcx-eob-head">
        <span className="rcx-mono">
          CURRICULUM · STAGE {String(stage.num).padStart(2, "0")} OF {curriculumStages.length}
        </span>
        <span className="rcx-eob-paid">LIVE ONLINE</span>
      </div>
      <h3 className="rcx-h3">{stage.title}</h3>
      <p className="rcx-eob-summary">{stage.summary}</p>
      <ol className="rcx-eob-lines">
        {stage.topics.map((topic, t) => (
          <li key={t}>
            <span className="rcx-mono rcx-eob-ln">{String(t + 1).padStart(2, "0")}</span>
            <span className="rcx-eob-topic">{topic}</span>
            <Check className="rcx-eob-check" aria-hidden="true" />
          </li>
        ))}
      </ol>
      <div className="rcx-eob-progress" aria-hidden="true">
        <span style={{ width: `${(stage.num / curriculumStages.length) * 100}%` }} />
      </div>
      <p className="rcx-mono rcx-eob-foot">
        Stage {stage.num} of {curriculumStages.length} · Claim lifecycle mastery
      </p>
    </div>
  );

  return (
    <div className="rcm-page rcx">
      <Helmet>
        <title>RCM Training in Saudi Arabia | Live Online RCM Course – ThoughtFlows</title>
        <meta
          name="description"
          content="Live online RCM training for learners in Saudi Arabia. Master claims, AR follow-up and denial management with expert trainers and career support."
        />
        <meta
          name="keywords"
          content="RCM training in Saudi Arabia, online RCM course Saudi Arabia, revenue cycle management Saudi Arabia, NPHIES, AR follow-up, denial management"
        />
        <link rel="canonical" href="https://thoughtflows.in/rcm-training-in-saudi-arabia" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="RCM Training in Saudi Arabia | Live Online RCM Course – ThoughtFlows" />
        <meta
          property="og:description"
          content="Live online RCM training for learners in Saudi Arabia. Master claims, AR follow-up and denial management with expert trainers and career support."
        />
        <meta property="og:url" content="https://thoughtflows.in/rcm-training-in-saudi-arabia" />
        <meta property="og:image" content={rcmSaudiBannerImg} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="RCM Training in Saudi Arabia | Live Online RCM Course – ThoughtFlows" />
        <meta
          name="twitter:description"
          content="Live online RCM training for learners in Saudi Arabia. Master claims, AR follow-up and denial management with expert trainers and career support."
        />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      {/* ============ 1. HERO BANNER ============ */}
      <div className="rcm-top-backdrop">
        <section className="rcm-banner-wrap">
          <img
            src={rcmSaudiBannerImg}
            alt="ThoughtFlows live online RCM training for learners in Saudi Arabia"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="rcm-banner-overlay absolute inset-0" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-12 md:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-white">
            <div className="lg:w-8/12">
              <div className="text-xs sm:text-sm uppercase tracking-widest text-[#7ee3ec] font-semibold mb-2">
                GLOBAL HEALTHCARE SKILLS · LIVE ONLINE FROM ANYWHERE IN THE KINGDOM
              </div>

              <h1 className="rcm-h1 text-3xl sm:text-5xl text-white mb-4">
                RCM Training in Saudi Arabia – Live Online Programme
              </h1>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-5 max-w-2xl">
                Healthcare finance is changing fast, in the Kingdom and around the world. ThoughtFlows offers RCM training in Saudi Arabia through live, instructor-led online classes, open to learners in Riyadh, Jeddah, Dammam and across the Kingdom. Learn how healthcare claims move from patient registration to final payment, and build skills that employers value internationally.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white/95 mb-7 list-none p-0">
                {heroBullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#7ee3ec] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#f59e0b] hover:bg-[#d97706] text-[#062447] font-semibold shadow-lg border-0 transition-colors"
                >
                  Book a Free Counselling Call
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="https://wa.me/919384576852"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#25D366] hover:bg-[#1fb858] text-white font-semibold shadow-lg no-underline transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  Chat on WhatsApp: +91 93845 76852
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#7ee3ec] font-medium tracking-wide m-0">
                35,000+ professionals trained · 30,000+ placed · 15 centres in India · Live online classes for Saudi Arabia
              </p>
            </div>

            <div className="lg:w-4/12 flex lg:justify-end w-full">
              <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-white text-[#097D8A] p-4 flex flex-col items-center justify-center text-center shadow-2xl border-4 border-[#7ee3ec]">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#f59e0b]">
                  ThoughtFlows
                </span>
                <span className="text-3xl font-bold text-[#062447] leading-tight my-1">
                  30,000+
                </span>
                <span className="text-xs font-semibold text-[#0f172a] leading-tight">
                  Professionals Placed
                  <br />
                  35,000+ Trained
                </span>
                <span className="mt-2 px-3 py-0.5 rounded-full bg-[#097D8A] text-white text-[10px] font-semibold uppercase tracking-wider">
                  AST Friendly Batches
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ 2. WHY RCM SKILLS MATTER IN SAUDI ARABIA TODAY ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-overview-head">
          <div>
            <span className="rcx-kicker">Saudi Healthcare Landscape</span>
            <h2 className="rcx-h2">Why RCM Skills Matter in Saudi Arabia Today</h2>
            <p className="rcx-lead">
              Saudi Arabia&apos;s healthcare sector is going through one of the biggest financial transformations in the region. Under Vision 2030, insurance coverage is expanding, private healthcare is growing, and claims are moving onto national digital platforms. Every one of these changes makes revenue cycle professionals more important, and makes RCM training in Saudi Arabia a smart investment in your career.
            </p>
          </div>
          <div className="rcx-receipt">
            <p className="rcx-mono rcx-receipt-title">PROGRAMME SNAPSHOT</p>
            <div className="rcx-receipt-row"><span>Format</span><b>Live Online</b></div>
            <div className="rcx-receipt-row"><span>Time Zone</span><b>AST (UTC+3)</b></div>
            <div className="rcx-receipt-row"><span>Stages</span><b>4 Core Stages</b></div>
            <div className="rcx-receipt-row rcx-receipt-total"><span>Career Support</span><b>Included</b></div>
          </div>
        </div>

        <div className="rcx-track">
          <div className="rcx-track-line" aria-hidden="true"><span className="rcx-track-pulse" /></div>
          {saudiDrivers.map((item, i) => (
            <article key={i} className="rcx-stub">
              <span className="rcx-stub-node">{i + 1}</span>
              <span className="rcx-mono rcx-stub-range">{item.range}</span>
              <h3 className="rcx-h3">{item.title}</h3>
              <p>{item.content}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ 3. A VIRTUAL CLASSROOM BUILT FOR LEARNERS IN THE KINGDOM ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">Live Online Experience</span>
              <h2 className="rcx-h2">A Virtual Classroom Built for Learners in the Kingdom</h2>
            </div>
            <p className="rcx-lead">
              You don&apos;t need to travel to train with ThoughtFlows. Our RCM training in Saudi Arabia is delivered fully online, with the same trainers, curriculum and standards our learners receive at our 15 centres in India.
            </p>
          </div>

          <div className="rcx-folders">
            {virtualClassroomFeatures.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="rcx-folder">
                  <span className="rcx-folder-tab rcx-mono">FEATURE {String(i + 1).padStart(2, "0")}</span>
                  <Icon className="rcx-folder-icon" />
                  <h3 className="rcx-h3">{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 4. WHAT YOU WILL MASTER (4 STAGES) ============ */}
      <section className="rcx-section" id="rcm-saudi-curriculum">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">Syllabus</span>
              <h2 className="rcx-h2">What You Will Master</h2>
            </div>
            <p className="rcx-lead">
              Our RCM training in Saudi Arabia follows the journey of a healthcare claim, in four stages.
            </p>
          </div>

          <div className="rcx-ledger">
            <ul className="rcx-ledger-list">
              {curriculumStages.map((stage, idx) => {
                const isActive = openStage === idx;
                return (
                  <li key={stage.num}>
                    <button
                      type="button"
                      onClick={() => setOpenStage(idx)}
                      aria-expanded={isActive}
                      className={`rcx-ledger-row ${isActive ? "is-active" : ""}`}
                    >
                      <span className="rcx-mono rcx-ledger-num">{String(stage.num).padStart(2, "0")}</span>
                      <span className="rcx-ledger-title">{stage.title}</span>
                      <span className="rcx-ledger-dots" aria-hidden="true" />
                      <span className="rcx-mono rcx-ledger-count">{stage.topics.length} topics</span>
                    </button>
                    {isActive && <div className="rcx-ledger-inline">{renderStageDetail(stage)}</div>}
                  </li>
                );
              })}
            </ul>
            <div className="rcx-ledger-panel">{renderStageDetail(activeStage)}</div>
          </div>
        </div>
      </section>

      {/* ============ 5. WHERE THIS TRAINING CAN TAKE YOU ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap rcx-careers">
          <div className="rcx-careers-photo">
            <img src={rcmCareerImg} alt="Healthcare RCM professionals collaborating on claims and billing" />
            <div className="rcx-careers-sticker">
              <TrendingUp />
              <span>Global &amp; Saudi<br />RCM career paths</span>
            </div>
          </div>
          <div>
            <span className="rcx-kicker">Career Pathways</span>
            <h2 className="rcx-h2">Where This Training Can Take You</h2>
            <p className="rcx-lead">
              Revenue cycle skills are in demand wherever healthcare is paid for through insurance. After completing your RCM training in Saudi Arabia with us, you can explore opportunities such as:
            </p>
            <div className="rcx-badges">
              {careerOpportunities.map((item, idx) => (
                <div key={idx} className="rcx-badge">
                  <span className="rcx-badge-slot" aria-hidden="true" />
                  <h3 className="rcx-h3">{item.role}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm sm:text-base text-[#334155]">
              Common roles include Claims Executive, Insurance Coordinator, AR Analyst, Denial Management Specialist, Billing Executive and Eligibility Verification Specialist.
            </p>
            <div className="rcx-cert-note">
              <BadgeCheck />
              <p>
                <b>Planning to work in the Saudi system?</b> Many Saudi employers look for knowledge of local standards such as ICD-10-AM, SBS and NPHIES. AAPC offers a dedicated{" "}
                <a
                  href="https://content.aapc.com/ccp-ksa-certification"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rcx-textlink"
                >
                  Clinical Coding Professional – Kingdom of Saudi Arabia (CCP-KSA)
                </a>{" "}
                certification, developed with the Council of Health Insurance, as a natural next step after your RCM foundation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 6. THE THOUGHTFLOWS ADVANTAGE ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">Why ThoughtFlows</span>
              <h2 className="rcx-h2">The ThoughtFlows Advantage</h2>
            </div>
            <p className="rcx-lead">
              We don&apos;t have a campus in Saudi Arabia, and we don&apos;t need one to deliver world-class training. Our strength is the people, processes and track record behind every live session.
            </p>
          </div>

          <div className="rcx-bento">
            {thoughtFlowsAdvantages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`rcx-bento-tile ${bentoTints[idx % bentoTints.length]} ${idx === 0 ? "rcx-bento-hero" : ""} ${bentoPhotos[idx] ? "rcx-bento-photo" : ""}`}
                >
                  {bentoPhotos[idx] && <img className="rcx-bento-img" src={bentoPhotos[idx]} alt="" aria-hidden="true" />}
                  {idx === 0 && <span className="rcx-bento-big">35,000+</span>}
                  <span className="rcx-squircle"><Icon /></span>
                  <h3 className="rcx-h3">{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 7. WHO SHOULD ENROL ============ */}
      <section className="rcx-section">
        <div className="rcx-wrap">
          <p className="rcx-start-line">Built for Learners Across Saudi Arabia</p>
          <div className="rcx-ticket">
            <div className="rcx-ticket-main">
              <span className="rcx-kicker">Eligibility</span>
              <h2 className="rcx-h2">Who Should Enrol</h2>
              <p>
                Our RCM training in Saudi Arabia is designed for motivated learners who want a career in healthcare administration and finance, with or without a clinical background.
              </p>
              <ul className="rcx-ticket-list">
                {eligibilityProfiles.map((p, i) => (
                  <li key={i}><CheckCircle2 /> {p}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm sm:text-base text-[#334155]">
                You&apos;ll need a good command of English, basic computer skills and a stable internet connection.
              </p>
            </div>
            <div className="rcx-ticket-stub">
              <span className="rcx-mono rcx-stub-admit">LIVE ONLINE</span>
              <span className="rcx-stub-course">Saudi Arabia Batch</span>
              <img src={photos.smallGroup} alt="Learners joining live online RCM training" />
              <button type="button" onClick={() => setIsOpen(true)} className="rcx-btn rcx-btn-amber rcx-btn-block">
                Book a Free Counselling Call <ArrowUpRight className="w-5 h-5" />
              </button>
              <a
                href="https://wa.me/919384576852"
                target="_blank"
                rel="noopener noreferrer"
                className="rcx-btn rcx-btn-ghost rcx-btn-block"
              >
                <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 8. FREQUENTLY ASKED QUESTIONS ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap rcx-faq">
          <aside className="rcx-faq-side">
            <span className="rcx-kicker">FAQ</span>
            <h2 className="rcx-h2">Frequently Asked Questions</h2>
            <div className="rcx-faq-help">
              <MessageCircle />
              <p>Still have a question? Our counsellors reply on WhatsApp.</p>
              <a href="https://wa.me/919384576852" target="_blank" rel="noopener noreferrer" className="rcx-btn rcx-btn-ghost">
                <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> Chat on WhatsApp
              </a>
            </div>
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

      {/* ============ 9. TAKE THE NEXT STEP + RELATED OFFERS ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="rcx-kicker">Enrol Online</span>
          <h2 className="rcx-h2">Take the Next Step in Your Healthcare Career</h2>
          <p className="rcx-lead mb-6">
            Join professionals who have built their careers with ThoughtFlows. Speak with our counsellors about RCM training in Saudi Arabia, find a batch that fits your schedule in the Kingdom, and start learning from wherever you are.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => setIsOpen(true)} className="rcx-btn rcx-btn-amber">
              Book a Free Counselling Call <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/919384576852"
              target="_blank"
              rel="noopener noreferrer"
              className="rcx-btn rcx-btn-ghost"
            >
              <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <p className="rcx-offers-title">THOUGHTFLOWS OFFERS</p>
        <div className="rcx-offers">
          {relatedOffers.map((offer, idx) => (
            <Link key={idx} to={offer.path} className="rcx-offer">
              <span className="rcx-offer-code rcx-mono">{offer.path.replace("/", "").toUpperCase()}</span>
              <span className="rcx-offer-arrow"><ArrowUpRight /></span>
              <GraduationCap className="rcx-offer-icon" />
              <h3 className="rcx-h3">{offer.title}</h3>
              <div className="rcx-offer-meta">
                <span><Clock /> {offer.duration}</span>
                <span>{offer.mode}</span>
              </div>
              <p>{offer.desc}</p>
              <span className="rcx-offer-more">Explore more details</span>
            </Link>
          ))}
        </div>

        <div className="rcx-contact">
          <p>
            WhatsApp: <a href="https://wa.me/919384576852" target="_blank" rel="noopener noreferrer">+91 93845 76852</a> · Email:{" "}
            <a href="mailto:info@thoughtflows.in">info@thoughtflows.in</a>
          </p>
          <Link to="/contact" className="rcx-btn rcx-btn-teal">
            Contact Us <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default RCMSaudiArabia;
