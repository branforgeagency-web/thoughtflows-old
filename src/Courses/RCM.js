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
  PhoneCall,
  ShieldCheck,
  BookOpen,
  Sunrise,
  Sunset,
  CalendarDays,
  Check,
  BadgeCheck,
  MessageCircle,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PopupContext } from "../context/PopupContext";
import { mediaUrl } from "../config/media";
import rcmWorkflowImg from "../images/rcm/rcm-workflow.jpg";
import rcmTrainingImg from "../images/rcm/rcm-training.jpg";
import rcmCareerImg from "../images/rcm/rcm-career.jpg";
import "./RCM.css";

const classroomImg = mediaUrl("images/Interiors/svm/svm-photo-03.jpg");
const keerthikaImg = mediaUrl("images/Profile images/Group 2 copy 24.png");
const manojImg = mediaUrl("images/Profile images/blazer pic/Manoj - Training Department Head.webp");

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
      "@id": "https://thoughtflows.in/revenue-cycle-management-course#course",
      name: "Revenue Cycle Management (RCM) Course",
      description:
        "Learn every step of the revenue cycle in healthcare, from verifying insurance to collecting payment. Get trained for accounts receivable, billing and denial management roles, with job placement assistance. Online and offline classes at 14 locations in India.",
      url: "https://thoughtflows.in/revenue-cycle-management-course",
      inLanguage: "en",
      provider: { "@id": "https://thoughtflows.in/#organization" },
      educationalCredentialAwarded:
        "ThoughtFlows course completion certificate",
      coursePrerequisites:
        "Graduates from any stream. No medical background required.",
      teaches: [
        "US healthcare and revenue cycle basics",
        "Medical terminology and anatomy basics",
        "Insurance eligibility and benefits verification",
        "Prior authorization",
        "ICD-10-CM, CPT and HCPCS Level II coding fundamentals",
        "Charge entry and claim submission",
        "Payment posting",
        "Accounts receivable (AR) follow-up",
        "Denial management and appeals",
        "HIPAA and healthcare compliance",
        "RCM reports and KPIs",
      ],
      hasCourseInstance: [
        {
          "@type": "CourseInstance",
          courseMode: "Online",
          courseWorkload: "PT2H",
        },
        {
          "@type": "CourseInstance",
          courseMode: "Onsite",
          courseWorkload: "PT2H",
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
          name: "Revenue Cycle Management Course",
          item: "https://thoughtflows.in/revenue-cycle-management-course",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is RCM the same as medical coding?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Medical coding turns diagnoses and procedures into codes. RCM covers the whole payment process, and coding is one part of it. This course includes coding basics so you understand how codes affect payment.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need a medical background to join the revenue cycle management course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Graduates from any stream can join. We teach medical terminology and US healthcare basics from the start.",
          },
        },
        {
          "@type": "Question",
          name: "What jobs can I get after the RCM course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "AR Caller, AR Analyst, Medical Billing Executive, Denial Management Executive, Payment Posting Executive, Eligibility Verification Executive and Prior Authorization Specialist.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide placement support after the revenue cycle management course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. ThoughtFlows offers resume building, mock interviews and placement assistance. Over 30,000 of our students have been placed.",
          },
        },
        {
          "@type": "Question",
          name: "Is there a certificate after the revenue cycle management course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, you receive a ThoughtFlows course completion certificate. You can also go on to take AAPC certifications such as CPB or CPC.",
          },
        },
        {
          "@type": "Question",
          name: "Can freshers get a job after the revenue cycle management course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Most entry-level RCM roles, such as AR Caller and Billing Executive, hire freshers who have completed practical training.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need good English for RCM jobs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Clear spoken English is important for AR calling roles. The course includes communication practice and mock calls to help you prepare.",
          },
        },
        {
          "@type": "Question",
          name: "Can I join the course while working or studying?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Weekend batches and online classes let you train alongside a job or college.",
          },
        },
        {
          "@type": "Question",
          name: "Will I learn on real RCM software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You'll learn the types of software RCM teams use, through demo versions and simulated work screens, along with Excel for AR reports.",
          },
        },
        {
          "@type": "Question",
          name: "Can I attend a demo class before joining?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Book a free demo class through the enquiry form or on WhatsApp.",
          },
        },
      ],
    },
  ],
};

const rcmDuties = [
  "Verifying a patient’s insurance coverage prior to the visit",
  "Entering the patient’s information and the charges incurred",
  "Preparing and submitting claims to the patient’s insurance company",
  "Following up on claims not paid in a timely manner",
  "Researching reasons claims were denied and taking appropriate action to appeal",
  "Posting payments received and reconciling the patient’s account",
  "At all times, complying with HIPAA and other regulations of the health care industry",
];

const careerReasons = [
  {
    title: "Open to any graduate",
    text: "You don't need a medical or science degree to start.",
  },
  {
    title: "Steady demand",
    text: "Hospitals and physician practices need claims processed every day of the year.",
  },
  {
    title: "Clear growth path",
    text: "Move from entry-level roles to quality, team lead and management positions.",
  },
  {
    title: "Skills that transfer",
    text: "Work in outsourcing companies, hospital billing teams, billing firms or insurance companies.",
  },
  {
    title: "Room to specialise",
    text: "Add AAPC certifications such as CPB or CPC as your career grows.",
  },
];

const careerPathSteps = [
  {
    step: "Step 1",
    role: "AR Caller / Billing Executive",
    summary: "Verify insurance, submit clean claims, and follow up with US payers.",
  },
  {
    step: "Step 2",
    role: "Senior AR Analyst / Denial Specialist",
    summary: "Resolve complex claim denials, underpayments, and payer appeals.",
  },
  {
    step: "Step 3",
    role: "Quality Analyst / Subject Matter Expert",
    summary: "Audit claim accuracy, mentor new associates, and refine workflows.",
  },
  {
    step: "Step 4",
    role: "Team Lead",
    summary: "Manage daily production SLAs, client metrics, and billing teams.",
  },
  {
    step: "Step 5",
    role: "Operations Manager",
    summary: "Lead multi-team RCM delivery, client escalations, and growth.",
  },
];

const comparisonRows = [
  {
    aspect: "What it covers",
    rcm: "The full payment process, from registration to final payment",
    coding: "Converting doctors' documentation into standard codes",
  },
  {
    aspect: "Daily work",
    rcm: "Insurance checks, billing, AR calls, denials, payment posting",
    coding: "Reading patient records, assigning ICD-10-CM, CPT and HCPCS codes",
  },
  {
    aspect: "Key skills",
    rcm: "Communication, follow-up, problem solving, payer rules",
    coding: "Anatomy, medical terminology, coding guidelines",
  },
  {
    aspect: "Calling involved",
    rcm: "Yes, especially in AR roles",
    coding: "Mostly desk work, little or no calling",
  },
  {
    aspect: "Who it suits",
    rcm: "Any graduate with good communication skills",
    coding: "Life science and health graduates (others can train too)",
  },
  {
    aspect: "Entry roles",
    rcm: "AR Caller, Billing Executive, Denial Executive",
    coding: "Medical Coder, Coding Trainee",
  },
  {
    aspect: "Certification",
    rcm: "AAPC CPB (optional)",
    coding: "AAPC CPC",
  },
];

const whyThoughtFlows = [
  {
    title: "Trusted by 35,000+ students",
    desc: "ThoughtFlows has trained more than 35,000 students and placed over 30,000 in healthcare jobs.",
    icon: Users,
  },
  {
    title: "Trainers from the industry",
    desc: "Learn from certified trainers who have worked on real US healthcare accounts and know what employers expect.",
    icon: Award,
  },
  {
    title: "Full revenue cycle, start to finish",
    desc: "Cover front-end, mid-cycle and back-end RCM, so you can work in any RCM team.",
    icon: TrendingUp,
  },
  {
    title: "Practice on real scenarios",
    desc: "Work through sample claims, EOBs, denial cases and AR call scripts, not just theory.",
    icon: FileCheck2,
  },
  {
    title: "Placement and HR support",
    desc: "Get resume building, mock interviews and placement assistance until you start your career.",
    icon: Briefcase,
  },
  {
    title: "14 branches plus online classes",
    desc: "Join a classroom near you or learn online from anywhere.",
    icon: MapPin,
  },
];

const courseFeatures = [
  {
    title: "Live interactive classes",
    desc: "Trainer-led sessions with presentations, workflow demos and live Q&A.",
    icon: Laptop,
  },
  {
    title: "Hands-on practice",
    desc: "Work with sample claim forms (CMS-1500, UB-04), EOBs, denial letters and AR call role-plays.",
    icon: PhoneCall,
  },
  {
    title: "Assessments",
    desc: "Module-wise tests, a final assessment and regular feedback on your progress.",
    icon: ShieldCheck,
  },
  {
    title: "Study materials",
    desc: "Module notes, process workflows, denial code reference sheets and AR call scripts.",
    icon: BookOpen,
  },
  {
    title: "Career support",
    desc: "Resume building, mock interviews and placement assistance.",
    icon: Briefcase,
  },
];

const trainingModules = [
  {
    num: 1,
    title: "Introduction to US Healthcare and RCM",
    summary: "Understand how the US healthcare system works and where RCM fits in.",
    topics: [
      "US healthcare system: providers, payers and patients",
      "Types of insurance: Medicare, Medicaid, commercial and self-pay",
      "The revenue cycle: front-end, mid-cycle and back-end",
      "Key terms: copay, coinsurance, deductible, out-of-pocket maximum",
    ],
  },
  {
    num: 2,
    title: "Medical Terminology and Anatomy Basics",
    summary: "Learn the medical language you will see in claims and patient records.",
    topics: [
      "Word roots, prefixes and suffixes",
      "Major body systems",
      "Common medical abbreviations",
    ],
  },
  {
    num: 3,
    title: "Front-End RCM: Patient Access",
    summary: "The first steps that prevent most denials later.",
    topics: [
      "Patient scheduling and registration",
      "Insurance eligibility and benefits verification",
      "Prior authorization and referrals",
      "Coordination of benefits (primary and secondary insurance)",
    ],
  },
  {
    num: 4,
    title: "Medical Coding Fundamentals for RCM",
    summary: "Know enough coding to understand claims and fix coding-related denials.",
    topics: [
      "ICD-10-CM diagnosis codes",
      "CPT procedure codes and HCPCS Level II codes",
      "Modifiers and how they affect payment",
      "Medical necessity and linking diagnosis to procedure",
    ],
  },
  {
    num: 5,
    title: "Charge Entry and Claim Submission",
    summary: "Turn services into accurate, payable claims.",
    topics: [
      "Charge entry and charge capture",
      "CMS-1500 (professional) and UB-04 (institutional) claim forms",
      "Claim scrubbing and clean claims",
      "Electronic claims, clearinghouses and claim rejections",
    ],
  },
  {
    num: 6,
    title: "Payment Posting",
    summary: "Record what the insurance paid and why.",
    topics: [
      "Reading EOBs and ERAs",
      "Manual and electronic payment posting",
      "Adjustments, write-offs and patient responsibility",
      "Refunds and credit balances",
    ],
  },
  {
    num: 7,
    title: "Accounts Receivable (AR) Follow-Up",
    summary: "Recover payment on unpaid claims, the most common RCM job role.",
    topics: [
      "AR ageing buckets and work prioritisation",
      "Calling insurance companies: call flow and scripts",
      "Using payer portals to check claim status",
      "Timely filing limits and claim corrections",
    ],
  },
  {
    num: 8,
    title: "Denial Management and Appeals",
    summary: "Find out why claims were denied and get them paid.",
    topics: [
      "Common denial reasons and CARC/RARC codes",
      "Root cause analysis and denial prevention",
      "Corrected claims, reconsiderations and appeal letters",
    ],
  },
  {
    num: 9,
    title: "Compliance and Regulations",
    summary: "Work ethically and within the law.",
    topics: [
      "HIPAA and patient data privacy",
      "Fraud, abuse and upcoding risks",
      "Medicare and Medicaid rules",
      "Basics of the No Surprises Act and patient billing rules",
    ],
  },
  {
    num: 10,
    title: "RCM Reports, KPIs and Tools",
    summary: "Measure how well a revenue cycle is performing.",
    topics: [
      "KPIs: days in AR, clean claim rate, denial rate, collection rate",
      "Practice management and billing software overview",
      "Excel basics for RCM reporting",
    ],
  },
  {
    num: 11,
    title: "Case Studies, Mock Calls and Assessments",
    summary: "Put it all together before you start work.",
    topics: [
      "End-to-end claim case studies",
      "Mock AR calls with trainer feedback",
      "Module tests and final assessment",
    ],
  },
];

const softwareTools = [
  {
    category: "Practice management & EHR systems",
    chips: ["Epic", "Oracle Health (Cerner)", "eClinicalWorks", "athenahealth", "NextGen", "AdvancedMD"],
    purpose: "For patient details, charge entry and claim history",
  },
  {
    category: "Clearinghouses",
    chips: ["Availity", "Waystar"],
    purpose: "For submitting claims, fixing rejections and receiving ERAs",
  },
  {
    category: "Payer portals",
    chips: ["Insurer Provider Portals", "Medicare Portals"],
    purpose: "For checking eligibility and claim status",
  },
  {
    category: "Code references",
    chips: ["ICD-10-CM", "CPT", "HCPCS Level II"],
    purpose: "For checking codes on denied claims",
  },
  {
    category: "Reporting & communication",
    chips: ["Microsoft Excel", "Microsoft Outlook"],
    purpose: "For AR trackers, reports and email follow-up",
  },
];

const careerRoles = [
  {
    role: "AR Caller / AR Analyst",
    desc: "Follow up with insurance companies on unpaid claims",
  },
  {
    role: "Medical Billing Executive",
    desc: "Enter charges and submit claims",
  },
  {
    role: "Denial Management Executive",
    desc: "Analyse denials and file appeals",
  },
  {
    role: "Payment Posting Executive",
    desc: "Post insurance and patient payments",
  },
  {
    role: "Eligibility Verification Executive",
    desc: "Check insurance coverage before visits",
  },
  {
    role: "Prior Authorization Specialist",
    desc: "Get insurer approval before procedures",
  },
  {
    role: "RCM Team Lead / Quality Analyst",
    desc: "Review work quality and lead teams (with experience)",
  },
];

const placementSteps = [
  {
    title: "Career counselling",
    desc: "Choose the right role after your revenue cycle management course: AR, billing, denials or eligibility.",
  },
  {
    title: "Resume building",
    desc: "Create an RCM-focused resume that shows your training and practical work.",
  },
  {
    title: "Communication training",
    desc: "Practise US call etiquette, professional email writing and spoken English for AR roles.",
  },
  {
    title: "Mock interviews",
    desc: "Prepare for HR rounds, technical rounds and live AR call tests.",
  },
  {
    title: "Interview opportunities",
    desc: "Get connected to healthcare outsourcing companies, billing firms and hospitals that are hiring.",
  },
  {
    title: "HR support after you join",
    desc: "Get guidance during your first months on the job.",
  },
];

const eligibilityProfiles = [
  "Graduates from any stream (B.Com, BBA, BA, B.Sc and others)",
  "Life science, pharmacy, nursing and allied health graduates",
  "Freshers looking for their first healthcare job",
  "Working professionals switching into the healthcare sector",
  "Existing medical coders and billers who want to understand the full revenue cycle",
];

const faqItems = [
  {
    q: "Is RCM the same as medical coding?",
    a: "No. Medical coding turns diagnoses and procedures into codes. RCM covers the whole payment process, and coding is one part of it. This course includes coding basics so you understand how codes affect payment.",
  },
  {
    q: "Do I need a medical background to join the revenue cycle management course?",
    a: "No. Graduates from any stream can join. We teach medical terminology and US healthcare basics from the start.",
  },
  {
    q: "What jobs can I get after the RCM course?",
    a: "AR Caller, AR Analyst, Medical Billing Executive, Denial Management Executive, Payment Posting Executive, Eligibility Verification Executive and Prior Authorization Specialist.",
  },
  {
    q: "Do you provide placement support after the revenue cycle management course?",
    a: "Yes. ThoughtFlows offers resume building, mock interviews and placement assistance. Over 30,000 of our students have been placed.",
  },
  {
    q: "Is there a certificate after the revenue cycle management course?",
    a: "Yes, you receive a ThoughtFlows course completion certificate. You can also go on to take AAPC certifications such as CPB or CPC.",
  },
  {
    q: "Can freshers get a job after the revenue cycle management course?",
    a: "Yes. Most entry-level RCM roles, such as AR Caller and Billing Executive, hire freshers who have completed practical training.",
  },
  {
    q: "Do I need good English for RCM jobs?",
    a: "Clear spoken English is important for AR calling roles. The course includes communication practice and mock calls to help you prepare.",
  },
  {
    q: "Can I join the course while working or studying?",
    a: "Yes. Weekend batches and online classes let you train alongside a job or college.",
  },
  {
    q: "Will I learn on real RCM software?",
    a: "You'll learn the types of software RCM teams use, through demo versions and simulated work screens, along with Excel for AR reports.",
  },
  {
    q: "Can I attend a demo class before joining?",
    a: "Yes. Book a free demo class through the enquiry form or on WhatsApp.",
  },
];

const relatedOffers = [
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
  {
    title: "Certified Inpatient Coder (CIC)",
    duration: "AAPC Certification",
    mode: "Online · Offline Classroom",
    desc: "Advance into inpatient facility coding, ICD-10-PCS, and MS-DRG assignment.",
    path: "/cic",
  },
];

const interior = (p) => mediaUrl(`images/Interiors/${p}`);
const photos = {
  liveClass: interior("svm/svm-photo-05.jpg"),
  studyClass: interior("svm/svm-photo-06.jpg"),
  smallGroup: interior("svm/svm-photo-08.jpg"),
  arDesk: interior("gvm/gvm-photo-01.jpg"),
  team: interior("hopes/hopes-photo-04.jpg"),
  boardroom: interior("hopes/hopes-photo-02.jpg"),
  reception: interior("hopes/hopes-photo-06.jpg"),
  kochiClass: interior("kochi/kochi-photo-04.jpg"),
  kochiRoom: interior("kochi/kochi-photo-02.jpg"),
};
const bgPhoto = (src) => ({ "--bg": `url("${src}")` });

const cycleSteps = [
  "Patient registration",
  "Eligibility check",
  "Coding & charge entry",
  "Claim submission",
  "Payment posting",
  "AR follow-up & denials",
];

const overviewStages = [
  {
    range: "Modules 1–3",
    title: "Insurance & Eligibility",
    text: "Master U.S. healthcare basics and verify patient insurance eligibility and benefits accurately before every visit.",
  },
  {
    range: "Modules 4–6",
    title: "Claim Coding & Billing",
    text: "Prepare and submit clean claims on CMS-1500 and UB-04 forms with accurate charge entry and coding alignment.",
  },
  {
    range: "Modules 7–9",
    title: "AR Calls & Denials",
    text: "Practice mock AR follow-up calls to US insurance companies, identify denial reasons, and write appeals.",
  },
  {
    range: "Modules 10–11",
    title: "EOBs, KPIs & Placement",
    text: "Read EOBs, post payments, track RCM KPIs, and earn your completion certificate with resume prep and mock interviews.",
  },
];


const reasonIcons = [GraduationCap, ShieldCheck, TrendingUp, Briefcase, Award];
const bentoPhotos = { 0: photos.reception, 5: photos.kochiRoom };
const bentoTints = ["rcx-tint-teal", "rcx-tint-cream", "rcx-tint-sky", "rcx-tint-mint", "rcx-tint-rose", "rcx-tint-sand"];

const RCM = () => {
  const { setIsOpen } = useContext(PopupContext);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const activeModule = trainingModules[openModule] || trainingModules[0];

  const renderModuleDetail = (mod) => (
    <div className="rcx-eob">
      <div className="rcx-eob-head">
        <span className="rcx-mono">STATEMENT · MODULE {String(mod.num).padStart(2, "0")} OF {trainingModules.length}</span>
        <span className="rcx-eob-paid">COVERED</span>
      </div>
      <h3 className="rcx-h3">{mod.title}</h3>
      <p className="rcx-eob-summary">{mod.summary}</p>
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
      <p className="rcx-mono rcx-eob-foot">
        Course progress {Math.round((mod.num / trainingModules.length) * 100)}%
      </p>
    </div>
  );

  return (
    <div className="rcm-page rcx">
      <Helmet>
        <title>Revenue Cycle Management Course | RCM Training – ThoughtFlows</title>
        <meta
          name="description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <meta
          name="keywords"
          content="revenue cycle management course, RCM course, RCM training, medical billing course, AR caller training, denial management course"
        />
        <link rel="canonical" href="https://thoughtflows.in/revenue-cycle-management-course" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Revenue Cycle Management Course with Placement Support | ThoughtFlows" />
        <meta
          property="og:description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <meta property="og:url" content="https://thoughtflows.in/revenue-cycle-management-course" />
        <meta property="og:image" content={rcmTrainingImg} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Revenue Cycle Management Course with Placement Support | ThoughtFlows" />
        <meta
          name="twitter:description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      {/* ============ 1. HERO BANNER (original design) ============ */}
      <div className="rcm-top-backdrop">
        {/* Rounded Hero Banner (.cdpg-banner style) */}
        <section className="rcm-banner-wrap">
          <img
            src={rcmTrainingImg}
            alt="ThoughtFlows RCM classroom training with AR calling and medical billing practice"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="rcm-banner-overlay absolute inset-0" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-12 md:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-white">
            <div className="lg:w-7/12">
              {/* Styled non-heading eyebrow & curriculum text */}
              <div className="text-xs sm:text-sm uppercase tracking-widest text-[#7ee3ec] font-semibold mb-1">
                LEARN WITH AI-INTEGRATED
              </div>
              <p className="text-lg sm:text-xl text-white/95 font-medium mb-3">
                Revenue Cycle Management Curriculum
              </p>

              {/* Single H1 */}
              <h1 className="rcm-h1 text-3xl sm:text-5xl text-white uppercase mb-6">
                Revenue Cycle Management (RCM) Course · Online &amp; Offline
              </h1>

              {/* Horizontal Key-Specs Strip (.cdbinner-specs) */}
              <div className="flex flex-wrap items-stretch gap-6 sm:gap-8 mb-7">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/80 mb-1">
                    Training Scope
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    11 Modules
                  </div>
                </div>
                <div className="rcm-specs-divider pl-6 sm:pl-8">
                  <div className="text-xs uppercase tracking-wider text-white/80 mb-1">
                    Mode of Training
                  </div>
                  <div className="text-sm sm:text-base text-white font-medium leading-snug">
                    Live Online · 14 India Locations · Weekday &amp; Weekend
                  </div>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#f59e0b] hover:bg-[#d97706] text-[#062447] font-semibold shadow-lg border-0 transition-colors"
                >
                  APPLY NOW
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="https://wa.me/919384576852"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#25D366] hover:bg-[#1fb858] text-white font-semibold shadow-lg no-underline transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  WHATSAPP US
                </a>
              </div>
            </div>

            {/* Right Circular Seal (ThoughtFlows Trust Seal) */}
            <div className="lg:w-4/12 flex lg:justify-end w-full">
              <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-white text-[#097D8A] p-4 flex flex-col items-center justify-center text-center shadow-2xl border-4 border-[#7ee3ec]">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#f59e0b]">
                  ThoughtFlows
                </span>
                <span className="text-3xl font-bold text-[#062447] leading-tight my-1">
                  30,000+
                </span>
                <span className="text-xs font-semibold text-[#0f172a] leading-tight">
                  Students Placed
                  <br />
                  35,000+ Trained
                </span>
                <span className="mt-2 px-3 py-0.5 rounded-full bg-[#097D8A] text-white text-[10px] font-semibold uppercase tracking-wider">
                  Placement Support
                </span>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* ============ 2. COURSE OVERVIEW — "Claim track" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-overview-head">
          <div>
            <span className="rcx-kicker">Course Details</span>
            <h2 className="rcx-h2">Course overview</h2>
            <p className="rcx-lead">
              Learn every step of the revenue cycle in healthcare, from verifying insurance
              to collecting payment. ThoughtFlows trains you for accounts receivable,
              billing, and denial management roles with job placement assistance.
            </p>
          </div>
          <div className="rcx-receipt">
            <p className="rcx-mono rcx-receipt-title">COURSE SUMMARY</p>
            <div className="rcx-receipt-row"><span>Modules</span><b>11</b></div>
            <div className="rcx-receipt-row"><span>Certification path</span><b>AAPC CPB</b></div>
            <div className="rcx-receipt-row"><span>Centres</span><b>14 + Live Online</b></div>
            <div className="rcx-receipt-row rcx-receipt-total"><span>Placement support</span><b>Included</b></div>
          </div>
        </div>

        <div className="rcx-track">
          <div className="rcx-track-line" aria-hidden="true"><span className="rcx-track-pulse" /></div>
          {overviewStages.map((stage, i) => (
            <article key={i} className="rcx-stub">
              <span className="rcx-stub-node">{i + 1}</span>
              <span className="rcx-mono rcx-stub-range">{stage.range}</span>
              <h3 className="rcx-h3">{stage.title}</h3>
              <p>{stage.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ 3. WHAT IS RCM — "Cycle dial" + clipboard ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-what">
            <div className="rcx-what-visual">
              <div className="rcx-what-main">
                <img src={photos.liveClass} alt="Trainer-led RCM class in progress at a ThoughtFlows classroom" />
              </div>
              <div className="rcx-what-inset">
                <img src={rcmWorkflowImg} alt="6-stage Healthcare Revenue Cycle Management lifecycle illustration" />
              </div>
              <div className="rcx-what-chip">
                <span className="rcx-dot" />
                <div>
                  <span className="rcx-mono">LIVE CLASS</span>
                  <b>Trainer-led RCM sessions</b>
                </div>
              </div>
            </div>

            <div className="rcx-what-copy">
              <span className="rcx-kicker">The basics</span>
              <h2 className="rcx-h2">What is Revenue Cycle Management?</h2>
              <p className="rcx-lead">
                Revenue Cycle Management involves the activities of a health care
                organization to generate revenue from the care they provide to a patient.
                It includes many steps, from the patient’s first visit to collect
                information to file an insurance claim, to ultimately collecting payment
                on that claim.
              </p>
              <p>
                Hospitals and doctors’ offices outsource the majority of these functions to
                be done in India, creating a large segment of the health care BPO industry.
                The ThoughtFlows revenue cycle management course trains you in the full
                cycle, so you understand both the billing side and the coding side of
                healthcare revenue.
              </p>
              <ol className="rcx-cycle-strip" aria-label="The six stages of the revenue cycle">
                {cycleSteps.map((step, i) => (
                  <li key={i}>
                    <span>{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rcx-duties">
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h2 className="rcx-h2 rcx-h2-sm">What does an RCM professional do?</h2>
              <p>
                RCM staff ensure health care facilities are reimbursed in full for the care
                they provide. As a result, they impact a hospital’s bottom line and there
                will always be job openings in this field.
              </p>
              <ul className="rcx-ruled">
                {rcmDuties.map((duty, i) => (
                  <li key={i}>
                    <span className="rcx-tick"><Check /></span>
                    {duty}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rcx-polaroids">
              <figure className="rcx-polaroid rcx-polaroid-a">
                <span className="rcx-tape" aria-hidden="true" />
                <img src={photos.arDesk} alt="ThoughtFlows trainees practising AR follow-up calls" />
                <figcaption>AR follow-up practice</figcaption>
              </figure>
              <figure className="rcx-polaroid rcx-polaroid-b">
                <span className="rcx-tape" aria-hidden="true" />
                <img src={classroomImg} alt="ThoughtFlows healthcare billing and coding classroom" />
                <figcaption>Billing practice workspace</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. WHY RCM CAREER — "Staircase + reasons" ============ */}
      <section className="rcx-section rcx-career-sec">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">Career growth</span>
              <h2 className="rcx-h2">Why choose RCM as a career?</h2>
            </div>
            <p className="rcx-lead">
              Start as a fresher on the phones or the billing desk, then climb, one step at a
              time, to running whole RCM operations.
            </p>
          </div>

          <div className="rcx-career-grid">
            <div className="rcx-stairs">
              <p className="rcx-mono rcx-stairs-label">YOUR CAREER PATH ↗</p>
              {[...careerPathSteps].reverse().map((s, ri) => {
                const i = careerPathSteps.length - 1 - ri;
                return (
                  <div key={i} className={`rcx-stair ${i === careerPathSteps.length - 1 ? "is-top" : ""}`} style={{ "--step": i }}>
                    <span className="rcx-stair-num">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="rcx-h3">{s.role}</h3>
                      <p>{s.summary}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rcx-reasons">
              <p className="rcx-mono rcx-reasons-label">WHY IT'S A SMART MOVE</p>
              {careerReasons.map((r, i) => {
                const Icon = reasonIcons[i % reasonIcons.length];
                return (
                  <div key={i} className="rcx-reason">
                    <span className="rcx-reason-icon"><Icon /></span>
                    <div>
                      <h3 className="rcx-h3">{r.title}</h3>
                      <p>{r.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 5. RCM VS CODING — "Versus spine" ============ */}
      <section className="rcx-section rcx-photo-bg rcx-photo-cream" style={bgPhoto(photos.boardroom)}>
        <div className="rcx-wrap">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="rcx-kicker">Compare</span>
            <h2 className="rcx-h2">RCM vs medical coding</h2>
            <p className="rcx-lead">
              Which course is right for you? RCM covers the whole payment process, while
              medical coding focuses on one step of it: turning medical records into codes.
            </p>
          </div>

          <div className="rcx-vs" role="table" aria-label="RCM compared with medical coding">
            <div className="rcx-vs-row rcx-vs-headrow" role="row">
              <div className="rcx-vs-cell rcx-vs-rcm" role="columnheader">Revenue cycle management</div>
              <div className="rcx-vs-mid" role="columnheader"><span className="rcx-vs-badge">VS</span></div>
              <div className="rcx-vs-cell rcx-vs-code" role="columnheader">Medical coding</div>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={i} className="rcx-vs-row" role="row">
                <div className="rcx-vs-cell rcx-vs-rcm" role="cell">{row.rcm}</div>
                <div className="rcx-vs-mid" role="rowheader"><span>{row.aspect}</span></div>
                <div className="rcx-vs-cell rcx-vs-code" role="cell">{row.coding}</div>
              </div>
            ))}
          </div>

          <p className="rcx-vs-note">
            Not sure which suits you?{" "}
            <button type="button" onClick={() => setIsOpen(true)} className="rcx-textlink">
              Talk to a ThoughtFlows counsellor
            </button>
            , or combine both courses (see{" "}
            <Link to="/cpc" className="rcx-textlink">CPC</Link> and{" "}
            <Link to="/cpb" className="rcx-textlink">CPB</Link>) for a wider career choice.
          </p>
        </div>
      </section>

      {/* ============ 6. TRAINING DETAILS — "Day dials" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-split-head">
          <div>
            <span className="rcx-kicker">Training details</span>
            <h2 className="rcx-h2">Batch timings that fit your life</h2>
          </div>
          <p className="rcx-lead">
            Classes run at our 14 branches across India and live online, with flexible
            weekday and weekend schedules plus affordable fees and EMI options.
          </p>
        </div>

        <div className="rcx-batches">
          <div className="rcx-batch">
            <div className="rcx-batch-photo"><img src={photos.liveClass} alt="ThoughtFlows morning batches classroom" /></div>
            <svg viewBox="0 0 200 90" className="rcx-arc" aria-hidden="true">
              <path d="M10 85 A90 90 0 0 1 190 85" />
              <circle cx="38" cy="38" r="9" className="rcx-sun" />
            </svg>
            <Sunrise className="rcx-batch-icon" />
            <h3 className="rcx-h3">Morning Batches</h3>
            <p>For full-time learners who want dedicated daytime training</p>
          </div>
          <div className="rcx-batch">
            <div className="rcx-batch-photo"><img src={photos.studyClass} alt="ThoughtFlows evening batches classroom" /></div>
            <svg viewBox="0 0 200 90" className="rcx-arc" aria-hidden="true">
              <path d="M10 85 A90 90 0 0 1 190 85" />
              <circle cx="166" cy="46" r="9" className="rcx-sun rcx-sun-dusk" />
            </svg>
            <Sunset className="rcx-batch-icon" />
            <h3 className="rcx-h3">Evening Batches</h3>
            <p>For working professionals, after regular office hours</p>
          </div>
          <div className="rcx-batch">
            <div className="rcx-batch-photo"><img src={photos.kochiClass} alt="ThoughtFlows weekend batches classroom" /></div>
            <div className="rcx-week" aria-hidden="true">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <span key={i} className={i > 4 ? "on" : ""}>{d}</span>
              ))}
            </div>
            <CalendarDays className="rcx-batch-icon" />
            <h3 className="rcx-h3">Weekend Batches</h3>
            <p>Convenient schedules if your weekdays are busy</p>
          </div>
        </div>
      </section>

      {/* ============ 7. WHY THOUGHTFLOWS — "Bento" ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">The ThoughtFlows difference</span>
              <h2 className="rcx-h2">Why choose ThoughtFlows</h2>
            </div>
            <p className="rcx-lead">
              A training partner that stays with you from the first class to your first
              job offer.
            </p>
          </div>

          <div className="rcx-bento">
            {whyThoughtFlows.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className={`rcx-bento-tile ${bentoTints[idx % bentoTints.length]} ${idx === 0 ? "rcx-bento-hero" : ""} ${bentoPhotos[idx] ? "rcx-bento-photo" : ""}`}>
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

      {/* ============ 8. COURSE FEATURES — "Folder tabs" ============ */}
      <section className="rcx-section">
       <div className="rcx-wrap">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="rcx-kicker">Inside the course</span>
          <h2 className="rcx-h2">Course features</h2>
        </div>
        <div className="rcx-folders">
          {courseFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="rcx-folder">
                <span className="rcx-folder-tab rcx-mono">FILE {String(i + 1).padStart(2, "0")}</span>
                <Icon className="rcx-folder-icon" />
                <h3 className="rcx-h3">{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            );
          })}
        </div>
       </div>
      </section>

      {/* ============ 9. MODULES — "EOB ledger" ============ */}
      <section className="rcx-section rcx-band-ice" id="rcm-all-modules">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">Syllabus</span>
              <h2 className="rcx-h2">11 modules, one complete cycle</h2>
            </div>
            <p className="rcx-lead">
              Pick a module to open its statement. Each line item is a topic you will
              practise in class.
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
                      <span className="rcx-ledger-title">{mod.title}</span>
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
        </div>
      </section>

      {/* ============ 10. SOFTWARE — "Keycaps" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-split-head">
          <div>
            <span className="rcx-kicker">Tools</span>
            <h2 className="rcx-h2">Software and tools covered</h2>
          </div>
          <p className="rcx-lead">
            Get familiar with the kinds of systems RCM teams use every day, through demo
            versions and simulated work screens.
          </p>
        </div>
        <div className="rcx-keyboard">
          {softwareTools.map((item, idx) => (
            <div key={idx} className="rcx-key-row">
              <div className="rcx-key-cat">
                <h3 className="rcx-h3">{item.category}</h3>
                <p>{item.purpose}</p>
              </div>
              <div className="rcx-keys">
                {item.chips.map((chip, c) => (
                  <span key={c} className="rcx-key">{chip}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ 11. CAREERS — "ID badges" ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap rcx-careers">
          <div className="rcx-careers-photo">
            <img src={rcmCareerImg} alt="Healthcare RCM professionals collaborating in a modern billing office" />
            <div className="rcx-careers-sticker">
              <Briefcase />
              <span>7 job roles<br />open to freshers &amp; up</span>
            </div>
          </div>
          <div>
            <span className="rcx-kicker">Jobs</span>
            <h2 className="rcx-h2">Career opportunities</h2>
            <p className="rcx-lead">
              RCM graduates work in healthcare outsourcing companies, hospital billing
              teams, medical billing firms and insurance companies.
            </p>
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
                <b>Certification path.</b> The course prepares you for entry-level jobs on
                its own. To grow further, take AAPC's{" "}
                <Link to="/cpb" className="rcx-textlink">Certified Professional Biller (CPB)</Link>{" "}
                exam (135 MCQs, 4 hours) or add{" "}
                <Link to="/cpc" className="rcx-textlink">CPC training</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 12. PLACEMENT — "Route map" ============ */}
      <section className="rcx-section">
       <div className="rcx-wrap">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="rcx-kicker">Placement support</span>
          <h2 className="rcx-h2">From classroom to your first payslip</h2>
          <p className="rcx-lead">
            ThoughtFlows has placed more than 30,000 students. Once you join our revenue
            cycle management course, our placement team works with you from your first mock
            interview until you join your first company.
          </p>
        </div>
        <ol className="rcx-route">
          {placementSteps.map((step, i) => (
            <li key={i} className="rcx-route-stop">
              <span className="rcx-route-pin"><span>{i + 1}</span></span>
              <div className="rcx-route-card">
                <h3 className="rcx-h3">{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
       </div>
      </section>

      {/* ============ 13. WHO CAN JOIN — "Admission ticket" ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <p className="rcx-start-line">Start Your RCM Career with ThoughtFlows</p>
          <div className="rcx-ticket">
            <div className="rcx-ticket-main">
              <span className="rcx-kicker">Eligibility Criteria</span>
              <h2 className="rcx-h2">Who can join</h2>
              <p>
                You don't need a medical background to join the revenue cycle management
                course. The course suits:
              </p>
              <ul className="rcx-ticket-list">
                {eligibilityProfiles.map((p, i) => (
                  <li key={i}><CheckCircle2 /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="rcx-ticket-stub">
              <span className="rcx-mono rcx-stub-admit">ADMIT ONE</span>
              <span className="rcx-stub-course">RCM Batch</span>
              <img src={photos.smallGroup} alt="Graduates and professionals training for RCM roles" />
              <button type="button" onClick={() => setIsOpen(true)} className="rcx-btn rcx-btn-amber rcx-btn-block">
                Apply Now <ArrowUpRight className="w-5 h-5" />
              </button>
              <a
                href="https://wa.me/919384576852"
                target="_blank"
                rel="noopener noreferrer"
                className="rcx-btn rcx-btn-ghost rcx-btn-block"
              >
                <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 14. TRAINERS — "Arch portraits" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-split-head">
          <div>
            <span className="rcx-kicker">Faculty</span>
            <h2 className="rcx-h2">Meet your trainers</h2>
          </div>
          <p className="rcx-lead">
            Our trainers are certified professionals who have worked in US healthcare
            billing and coding.
          </p>
        </div>
        <div className="rcx-trainers">
          <div className="rcx-trainer">
            <div className="rcx-arch">
              <img src={keerthikaImg} alt="Keerthika - Training Manager, ThoughtFlows" />
            </div>
            <div>
              <h3 className="rcx-h3">Keerthika – Training Manager, ThoughtFlows</h3>
              <div className="rcx-creds">
                <span>CPC certified</span>
                <span>CPMA certified</span>
                <span>6 years of training</span>
              </div>
              <p>Leads curriculum quality and trainer standards across ThoughtFlows programmes.</p>
            </div>
          </div>
          <div className="rcx-trainer">
            <div className="rcx-arch rcx-arch-amber">
              <img src={manojImg} alt="Manoj - Training Department Head, ThoughtFlows" />
            </div>
            <div>
              <h3 className="rcx-h3">RCM &amp; AR Domain Specialists</h3>
              <div className="rcx-creds">
                <span>CPB / CPC certified</span>
                <span>US Healthcare Billing &amp; AR Veterans</span>
              </div>
              <p>
                Dedicated RCM practitioners with hands-on experience in US payer follow-up,
                denial appeals, and claim resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 15. FAQ — "Conversation" ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap rcx-faq">
          <aside className="rcx-faq-side">
            <span className="rcx-kicker">FAQ</span>
            <h2 className="rcx-h2">Frequently asked questions</h2>
            <div className="rcx-faq-help">
              <MessageCircle />
              <p>Still have a question? Our counsellors reply on WhatsApp.</p>
              <a href="https://wa.me/919384576852" target="_blank" rel="noopener noreferrer" className="rcx-btn rcx-btn-ghost">
                <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> Ask on WhatsApp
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

      {/* ============ 16. THOUGHTFLOWS OFFERS — "Index cards" ============ */}
      <section className="rcx-section rcx-wrap">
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
            Call / WhatsApp: <a href="tel:+919384576852">+91 93845 76852</a> · Email:{" "}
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

export default RCM;
