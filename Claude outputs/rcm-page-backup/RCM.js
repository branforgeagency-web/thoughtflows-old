import React, { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowDown,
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
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PopupContext } from "../context/PopupContext";
import { mediaUrl } from "../config/media";
import rcmWorkflowImg from "../images/rcm/rcm-workflow.jpg";
import rcmTrainingImg from "../images/rcm/rcm-training.jpg";
import rcmCareerImg from "../images/rcm/rcm-career.jpg";
import rcmTrainerImg from "../images/rcm/rcm-trainer.jpg";
import "./RCM.css";

const classroomImg = mediaUrl("images/Interiors/svm/svm-photo-03.jpg");
const keerthikaImg = mediaUrl("images/Profile images/Group 2 copy 24.png");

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

const RCM = () => {
  const { setIsOpen } = useContext(PopupContext);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleModuleCardClick = (idx) => {
    setOpenModule(idx);
    const el = document.getElementById("rcm-all-modules");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="rcm-page">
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
        <link
          rel="canonical"
          href="https://thoughtflows.in/revenue-cycle-management-course"
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Revenue Cycle Management Course with Placement Support | ThoughtFlows"
        />
        <meta
          property="og:description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <meta
          property="og:url"
          content="https://thoughtflows.in/revenue-cycle-management-course"
        />
        <meta property="og:image" content={rcmTrainingImg} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Revenue Cycle Management Course with Placement Support | ThoughtFlows"
        />
        <meta
          name="twitter:description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
      </Helmet>

      {/* 1. PALE ICE-BLUE TOP BACKDROP: Rounded Hero Banner + Course Overview */}
      <div className="rcm-top-backdrop pb-20">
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

        {/* Course Overview — Staggered Flow Layout */}
        <section className="max-w-6xl mx-auto px-4 pt-12 pb-20">
          <div className="bg-white rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(6,36,71,0.06)] border border-slate-100">
            {/* Top Row: Pill + Heading + Intro (left) & Stepped Highlight Blocks (right) */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-xl space-y-4">
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8f3f6] text-[#097D8A] text-xs font-semibold tracking-wide">
                  Course Details
                </span>
                <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] m-0">
                  Course overview
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed m-0">
                  Learn every step of the revenue cycle in healthcare, from
                  verifying insurance to collecting payment. ThoughtFlows trains
                  you for accounts receivable, billing, and denial management
                  roles with job placement assistance.
                </p>
              </div>

              {/* Stepped Highlight Blocks (matching reference right-side blocks) */}
              <div className="flex items-end gap-3 shrink-0">
                <div className="bg-[#f1f5f9] rounded-xl px-5 py-3.5 min-w-[125px]">
                  <p className="text-xs font-semibold text-[#0f172a] m-0">
                    11 Modules
                  </p>
                  <p className="text-[11px] text-[#64748b] m-0 mt-0.5">
                    AAPC CPB Path
                  </p>
                </div>
                <div className="bg-[#9ae6ee] rounded-xl px-5 py-5 min-w-[140px]">
                  <p className="text-xs font-semibold text-[#062447] m-0">
                    14 Centres
                  </p>
                  <p className="text-[11px] text-[#095963] m-0 mt-0.5">
                    + Live Online
                  </p>
                </div>
              </div>
            </div>

            {/* Staggered 4-Stage Zig-Zag Flow */}
            <div className="space-y-6 md:space-y-0">
              {/* Row 1: Card 1 (left) + Dashed Arrow 1 -> 2 (right) */}
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4">
                <div className="md:col-span-6 lg:col-span-5">
                  <div className="relative flex items-stretch gap-4 rounded-[22px] bg-[#effbfc] p-4 sm:p-5 border border-[#d6f1f4]">
                    <div className="w-7 shrink-0 rounded-full bg-[#095d67] text-white flex items-center justify-center py-3">
                      <span
                        className="text-[11px] font-semibold tracking-wide whitespace-nowrap"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        Modules 1–3
                      </span>
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-[#097D8A] shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                        <h3 className="!font-sans text-base sm:text-lg font-bold text-[#0f172a] m-0">
                          1 Insurance &amp; Eligibility
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
                        Master U.S. healthcare basics and verify patient
                        insurance eligibility and benefits accurately before
                        every visit.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dashed L-arrow right -> down (Card 1 to Card 2) */}
                <div className="hidden md:flex md:col-span-6 lg:col-span-7 justify-start pl-2 self-end pb-1">
                  <svg
                    viewBox="0 0 220 72"
                    className="w-48 lg:w-56 h-16 text-[#64748b]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 4 14 H 192 Q 204 14 204 26 V 64"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M 199 58 L 204 65 L 209 58"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Row 2: Dashed Arrow 2 -> 3 (left) + Card 2 (right) */}
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:-mt-2">
                <div className="hidden md:flex md:col-span-6 lg:col-span-6 justify-end pr-2 self-end pb-1">
                  <svg
                    viewBox="0 0 220 84"
                    className="w-48 lg:w-56 h-20 text-[#64748b]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 216 14 H 28 Q 16 14 16 26 V 76"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M 11 70 L 16 77 L 21 70"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="md:col-span-6 lg:col-span-6">
                  <div className="relative flex items-stretch gap-4 rounded-[22px] bg-[#f8fafc] p-4 sm:p-5 border border-slate-100">
                    <div className="w-7 shrink-0 rounded-full bg-[#1e293b] text-white flex items-center justify-center py-3">
                      <span
                        className="text-[11px] font-semibold tracking-wide whitespace-nowrap"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        Modules 4–6
                      </span>
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0f172a] shrink-0">
                          <FileCheck2 className="w-4 h-4" />
                        </span>
                        <h3 className="!font-sans text-base sm:text-lg font-bold text-[#0f172a] m-0">
                          2 Claim Coding &amp; Billing
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
                        Prepare and submit clean claims on CMS-1500 and UB-04
                        forms with accurate charge entry and coding alignment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3: Card 3 (left) + Dashed Arrow 3 -> 4 (right) */}
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:-mt-2">
                <div className="md:col-span-6 lg:col-span-5 md:col-start-2 lg:col-start-2">
                  <div className="relative flex items-stretch gap-4 rounded-[22px] bg-[#f8fafc] p-4 sm:p-5 border border-slate-100">
                    <div className="w-7 shrink-0 rounded-full bg-[#1e293b] text-white flex items-center justify-center py-3">
                      <span
                        className="text-[11px] font-semibold tracking-wide whitespace-nowrap"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        Modules 7–9
                      </span>
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-[#0f172a] shrink-0">
                          <PhoneCall className="w-4 h-4" />
                        </span>
                        <h3 className="!font-sans text-base sm:text-lg font-bold text-[#0f172a] m-0">
                          3 AR Calls &amp; Denials
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
                        Practice mock AR follow-up calls to US insurance
                        companies, identify denial reasons, and write appeals.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dashed L-arrow right -> down (Card 3 to Card 4) */}
                <div className="hidden md:flex md:col-span-5 lg:col-span-6 justify-start pl-2 self-end pb-1">
                  <svg
                    viewBox="0 0 220 72"
                    className="w-44 lg:w-52 h-16 text-[#64748b]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 4 14 H 184 Q 196 14 196 26 V 64"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M 191 58 L 196 65 L 201 58"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Row 4: Card 4 (bottom-right) */}
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:-mt-2">
                <div className="md:col-span-6 lg:col-span-6 md:col-start-7 lg:col-start-7">
                  <div className="relative flex items-stretch gap-4 rounded-[22px] bg-[#effbfc] p-4 sm:p-5 border border-[#d6f1f4]">
                    <div className="w-7 shrink-0 rounded-full bg-[#095d67] text-white flex items-center justify-center py-3">
                      <span
                        className="text-[11px] font-semibold tracking-wide whitespace-nowrap"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        Modules 10–11
                      </span>
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-[#097D8A] shrink-0">
                          <TrendingUp className="w-4 h-4" />
                        </span>
                        <h3 className="!font-sans text-base sm:text-lg font-bold text-[#0f172a] m-0">
                          4 EOBs, KPIs &amp; Placement
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed m-0">
                        Read EOBs, post payments, track RCM KPIs, and earn your
                        completion certificate with resume prep and mock
                        interviews.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. SOLID TEAL SECTION (#097D8A) with .rcm-section-radius + Rotating Badge */}
      <section className="rcm-section-radius bg-[#097D8A] text-white pt-16 pb-24 px-4 z-10">
        <div className="max-w-6xl mx-auto relative">
          {/* Rotating circular badge straddling top-right */}
          <div className="hidden md:flex items-center justify-center w-28 h-28 rounded-full bg-white text-[#062447] shadow-xl border-4 border-[#f59e0b] absolute -top-28 right-6">
            <div className="rcm-rotating-badge text-[10px] font-bold uppercase tracking-widest text-center leading-tight px-2">
              THOUGHTFLOWS · RCM · AI-INTEGRATED ·
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-5">
              <div className="rcm-photo-37 bg-white p-3 shadow-xl">
                <img
                  src={rcmWorkflowImg}
                  alt="6-stage Healthcare Revenue Cycle Management lifecycle illustration"
                  className="w-full h-auto rounded-[28px] object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="rcm-h2 text-3xl sm:text-4xl text-white">
                What is Revenue Cycle Management?
              </h2>
              <p className="text-white/95 text-base sm:text-lg leading-relaxed">
                Revenue Cycle Management involves the activities of a health
                care organization to generate revenue from the care they provide
                to a patient. It includes many steps, from the patient’s first
                visit to collect information to file an insurance claim, to
                ultimately collecting payment on that claim.
              </p>
              <p className="text-white/90 text-base leading-relaxed">
                Hospitals and doctors’ offices outsource the majority of these
                functions to be done in India, creating a large segment of the
                health care BPO industry. The ThoughtFlows revenue cycle
                management course trains you in the full cycle, so you
                understand both the billing side and the coding side of
                healthcare revenue.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="rcm-h2 text-3xl sm:text-4xl text-white">
                What does an RCM professional do?
              </h2>
              <p className="text-white/95 text-base sm:text-lg leading-relaxed">
                RCM staff ensure health care facilities are reimbursed in full
                for the care they provide. As a result, they impact a
                hospital’s bottom line and there will always be job openings in
                this field.
              </p>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {rcmDuties.map((duty, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-white/95 text-sm sm:text-base"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#f59e0b] shrink-0 mt-0.5" />
                    <span>{duty}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rcm-photo-37 shadow-xl h-[300px] sm:h-[340px]">
                <img
                  src={classroomImg}
                  alt="ThoughtFlows healthcare billing and coding classroom"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHITE SECTION: Why Choose RCM (Numbered Pill Steps), RCM vs Coding, Training Details */}
      <section className="rcm-section-radius bg-white pt-16 pb-24 px-4 z-20">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Why choose RCM as a career? + Ascending Career Path */}
          <div className="space-y-10">
            {/* Desktop: Ascending Curved Process Path */}
            <div className="hidden lg:block relative w-full h-[550px]">
              {/* Soft pastel circle behind final step (top-right) */}
              <div
                aria-hidden="true"
                className="absolute right-2 top-0 w-56 h-56 rounded-full bg-[#eaf8fa] pointer-events-none"
              />

              {/* Top-left Heading + Intro + CTA */}
              <div className="relative z-20 max-w-[430px] space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#097D8A] m-0">
                  A typical RCM career path
                </p>
                <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] m-0">
                  Why choose RCM as a career?
                </h2>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed m-0">
                  Every US healthcare claim has to be verified, billed, followed
                  up and paid, and much of that work is done by teams in India.
                  That makes RCM one of the steadiest entry points into
                  healthcare jobs.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#097D8A] hover:bg-[#076671] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(9,125,138,0.28)] transition border-0 cursor-pointer"
                  >
                    Get Started
                  </button>
                </div>
              </div>

              {/* Ascending S-Curve SVG */}
              <svg
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
              >
                <defs>
                  <linearGradient id="rcmPathGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#13a8b8" />
                    <stop offset="100%" stopColor="#097D8A" />
                  </linearGradient>
                  <filter id="rcmPathShadow" x="-10%" y="-20%" width="120%" height="150%">
                    <feDropShadow
                      dx="0"
                      dy="8"
                      stdDeviation="6"
                      floodColor="#097D8A"
                      floodOpacity="0.22"
                    />
                  </filter>
                </defs>
                <path
                  d="M 20 315 C 48 342, 70 365, 95 365 C 165 365, 225 295, 300 295 C 375 295, 430 235, 505 235 C 585 235, 635 145, 705 145 C 775 145, 825 78, 895 78 C 925 78, 945 80, 965 82"
                  fill="none"
                  stroke="url(#rcmPathGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#rcmPathShadow)"
                />
              </svg>

              {/* Positioned Milestone Nodes */}
              {[
                { left: "9.5%", top: "73%" },
                { left: "30%", top: "59%" },
                { left: "50.5%", top: "47%" },
                { left: "70.5%", top: "29%" },
                { left: "89.5%", top: "15.6%" },
              ].map((pos, i) => {
                const item = careerPathSteps[i];
                if (!item) return null;
                return (
                  <div
                    key={item.step}
                    style={{ left: pos.left, top: pos.top }}
                    className="absolute z-20 -translate-x-5 -translate-y-5"
                  >
                    {/* Large faded watermark number */}
                    <span
                      aria-hidden="true"
                      className="absolute left-12 -top-2 text-[74px] font-extrabold leading-none text-[#097D8A]/[0.08] select-none pointer-events-none"
                    >
                      {i + 1}
                    </span>

                    {/* White rounded-square node with centered dot */}
                    <div className="relative w-10 h-10 rounded-xl bg-white border border-slate-100 shadow-[0_10px_28px_rgba(6,36,71,0.12)] flex items-center justify-center">
                      <span className="w-3 h-3 rounded-full bg-[#097D8A]" />
                    </div>

                    {/* Step Title + Summary */}
                    <div className="mt-3 w-[180px] -ml-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#097D8A] mb-0.5">
                        {item.step}
                      </p>
                      <h3 className="!font-sans text-sm font-bold text-[#0f172a] leading-snug mb-1">
                        {item.role}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed m-0">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile / Tablet: Header + Vertical Stepped Path */}
            <div className="lg:hidden space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#097D8A] m-0">
                  A typical RCM career path
                </p>
                <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] m-0">
                  Why choose RCM as a career?
                </h2>
                <p className="text-[#334155] leading-relaxed m-0">
                  Every US healthcare claim has to be verified, billed, followed
                  up and paid, and much of that work is done by teams in India.
                  That makes RCM one of the steadiest entry points into
                  healthcare jobs.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#097D8A] hover:bg-[#076671] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(9,125,138,0.28)] transition border-0 cursor-pointer"
                  >
                    Get Started
                  </button>
                </div>
              </div>

              <div className="relative pl-6 space-y-6">
                <div
                  aria-hidden="true"
                  className="absolute left-[19px] top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-[#13a8b8] to-[#097D8A]"
                />
                {careerPathSteps.map((item, i) => (
                  <div key={item.step} className="relative pl-8">
                    <div className="absolute left-0 top-1 -translate-x-1/2 w-9 h-9 rounded-xl bg-white border border-slate-100 shadow-[0_8px_20px_rgba(6,36,71,0.1)] flex items-center justify-center">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#097D8A]" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-2 -top-1 text-5xl font-extrabold leading-none text-[#097D8A]/[0.08] select-none pointer-events-none"
                    >
                      {i + 1}
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#097D8A] mb-0.5">
                      {item.step}
                    </p>
                    <h3 className="!font-sans text-base font-bold text-[#0f172a] leading-snug mb-1">
                      {item.role}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed m-0">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Career Reasons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 pt-6 border-t border-slate-100">
              {careerReasons.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#13a8b8] mt-2 shrink-0" />
                  <p className="text-sm sm:text-base text-[#334155] m-0">
                    <strong className="font-semibold text-[#0f172a]">{item.title}.</strong>{" "}
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RCM vs medical coding */}
          <div>
            <div className="max-w-3xl mb-6">
              <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] mb-2">
                RCM vs medical coding
              </h2>
              <p className="text-[#334155]">
                Which course is right for you? RCM covers the whole payment
                process, while medical coding focuses on one step of it: turning
                medical records into codes.
              </p>
            </div>

            <div className="overflow-x-auto rounded-[24px] border border-slate-200 shadow-sm">
              <table className="rcm-table">
                <thead>
                  <tr>
                    <th>Aspect</th>
                    <th>Revenue cycle management</th>
                    <th>Medical coding</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={i}>
                      <td className="font-semibold text-[#0f172a]">
                        {row.aspect}
                      </td>
                      <td>{row.rcm}</td>
                      <td>{row.coding}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[#334155] mt-5 mb-0">
              Not sure which suits you?{" "}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="text-[#097D8A] underline font-semibold bg-transparent border-0 p-0 cursor-pointer"
              >
                Talk to a ThoughtFlows counsellor
              </button>
              , or combine both courses (see{" "}
              <Link to="/cpc" className="text-[#097D8A] underline">
                CPC
              </Link>{" "}
              and{" "}
              <Link to="/cpb" className="text-[#097D8A] underline">
                CPB
              </Link>
              ) for a wider career choice.
            </p>
          </div>

          {/* Training details */}
          <div>
            <div className="max-w-3xl mb-7">
              <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] mb-2">
                Training details
              </h2>
              <p className="text-lg font-semibold text-[#097D8A] mb-2">
                Batch Timings That Fit Your Life
              </p>
              <p className="text-[#334155] m-0">
                Classes run at our 14 branches across India and live online,
                with flexible weekday and weekend schedules plus affordable fees
                and EMI options.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-[24px] bg-[#eaf8fa] p-6">
                <div className="flex items-center gap-2 text-[#097D8A] font-semibold text-lg mb-2">
                  <Clock className="w-5 h-5" />
                  <span>Morning Batches</span>
                </div>
                <p className="text-sm sm:text-base text-[#334155] m-0">
                  For full-time learners who want dedicated daytime training
                </p>
              </div>
              <div className="rounded-[24px] bg-[#eaf8fa] p-6">
                <div className="flex items-center gap-2 text-[#097D8A] font-semibold text-lg mb-2">
                  <Clock className="w-5 h-5" />
                  <span>Evening Batches</span>
                </div>
                <p className="text-sm sm:text-base text-[#334155] m-0">
                  For working professionals, after regular office hours
                </p>
              </div>
              <div className="rounded-[24px] bg-[#eaf8fa] p-6">
                <div className="flex items-center gap-2 text-[#097D8A] font-semibold text-lg mb-2">
                  <Clock className="w-5 h-5" />
                  <span>Weekend Batches</span>
                </div>
                <p className="text-sm sm:text-base text-[#334155] m-0">
                  Convenient schedules if your weekdays are busy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEEP NAVY SECTION (#062447): Why Choose ThoughtFlows, Course Features, 11-Module Card Grid */}
      <section className="rcm-section-radius bg-[#062447] text-white pt-16 pb-24 px-4 z-30">
        <div className="max-w-6xl mx-auto space-y-14">
          {/* Why choose ThoughtFlows */}
          <div>
            <h2 className="rcm-h2 text-3xl sm:text-4xl text-white mb-6">
              Why choose ThoughtFlows
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {whyThoughtFlows.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-[24px] bg-white/10 backdrop-blur-sm p-6 border border-white/15"
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="w-10 h-10 rounded-full bg-[#13a8b8] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <p className="text-lg font-semibold text-white m-0">
                        {item.title}
                      </p>
                    </div>
                    <p className="text-sm sm:text-base text-white/90 m-0">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Course features */}
          <div>
            <h2 className="rcm-h2 text-3xl sm:text-4xl text-white mb-6">
              Course features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {courseFeatures.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-[22px] bg-white text-[#0f172a] p-5"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#097D8A] text-white flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-base font-semibold text-[#0f172a] mb-1.5">
                      {feat.title}
                    </p>
                    <p className="text-sm text-[#334155] m-0">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 11-Module Card Grid */}
          <div>
            <h2 className="rcm-h2 text-3xl sm:text-4xl text-white mb-2">
              RCM training modules
            </h2>
            <p className="text-white/90 mb-7">
              11 structured modules covering front-end, mid-cycle and back-end
              revenue cycle management. Click any module to view its syllabus
              below.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {trainingModules.map((mod, idx) => (
                <button
                  key={mod.num}
                  type="button"
                  onClick={() => handleModuleCardClick(idx)}
                  className="rcm-module-grid-card"
                >
                  <div className="flex items-center justify-between w-full mb-4">
                    <span
                      className={
                        idx % 2 === 0 ? "rcm-dot-teal" : "rcm-dot-amber"
                      }
                    />
                    <ArrowUpRight className="w-5 h-5 text-[#062447]" />
                  </div>
                  <div>
                    <div className="text-base font-semibold text-[#097D8A] mb-1">
                      Module {mod.num}
                    </div>
                    <h3 className="rcm-h3 text-base font-semibold text-[#0f172a] m-0">
                      {mod.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHITE SECTION: Interactive ALL MODULES Accordion, Software & Tools, Career, Placement */}
      <section className="rcm-section-radius bg-white pt-16 pb-16 px-4 z-40">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Interactive ALL MODULES Flush Accordion (.accordion-style-1) */}
          <div id="rcm-all-modules" className="scroll-mt-24">
            <p className="text-3xl sm:text-5xl font-semibold uppercase text-[#0f172a] tracking-tight mb-8">
              ALL MODULES
            </p>

            <div>
              {trainingModules.map((mod, idx) => {
                const isOpen = openModule === idx;
                return (
                  <div key={mod.num} className="rcm-accordion-row">
                    <button
                      type="button"
                      onClick={() => setOpenModule(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 bg-transparent border-0 text-left cursor-pointer"
                    >
                      <span className="text-lg sm:text-xl font-semibold text-[#0f172a]">
                        Module {mod.num}: {mod.title}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[#64748b] flex items-center justify-center text-[#0f172a] shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-6 pt-1">
                        <p className="text-[#334155] mb-4">{mod.summary}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {mod.topics.map((topic, tIdx) => (
                            <div
                              key={tIdx}
                              className="flex items-start gap-2.5 text-sm sm:text-base text-[#0f172a]"
                            >
                              <span className="w-5 h-5 rounded-full bg-[#13a8b8] text-white flex items-center justify-center shrink-0 mt-0.5">
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </span>
                              <span>{topic}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Software and tools covered */}
          <div>
            <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] mb-2">
              Software and tools covered
            </h2>
            <p className="text-[#334155] mb-7">
              You'll learn the types of systems RCM teams use every day, through
              demo versions and simulated work screens.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {softwareTools.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-[24px] bg-[#eaf8fa] p-6"
                >
                  <p className="text-xs uppercase tracking-wider text-[#097D8A] font-semibold mb-3">
                    {item.category}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {item.chips.map((chip, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-3 py-1 rounded-full bg-white text-[#0f172a] text-xs sm:text-sm font-medium shadow-sm"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-[#334155] m-0">{item.purpose}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Career opportunities + Career photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] mb-2">
                Career opportunities
              </h2>
              <p className="text-[#334155] mb-6">
                RCM graduates work in healthcare outsourcing companies, hospital
                billing teams, medical billing firms and insurance companies.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                {careerRoles.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-[20px] bg-[#f6fafb] border border-[#cdeff3] p-4"
                  >
                    <p className="text-base font-semibold text-[#097D8A] mb-1">
                      {item.role}
                    </p>
                    <p className="text-sm text-[#334155] m-0">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-[22px] bg-[#fff8eb] border border-[#fde68a] p-5">
                <p className="text-sm font-semibold text-[#d97706] uppercase tracking-wider mb-1">
                  Certification path
                </p>
                <p className="text-sm sm:text-base text-[#0f172a] m-0">
                  The course prepares you for entry-level jobs on its own. To
                  grow further, take AAPC's{" "}
                  <Link to="/cpb" className="text-[#097D8A] underline">
                    Certified Professional Biller (CPB)
                  </Link>{" "}
                  exam (135 MCQs, 4 hours) or add{" "}
                  <Link to="/cpc" className="text-[#097D8A] underline">
                    CPC training
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rcm-photo-37 shadow-xl h-[340px] sm:h-[420px]">
                <img
                  src={rcmCareerImg}
                  alt="Healthcare RCM professionals collaborating in a modern billing office"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Placement support */}
          <div>
            <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] mb-2">
              Placement support
            </h2>
            <p className="text-[#334155] mb-6 max-w-3xl">
              ThoughtFlows has placed more than 30,000 students. Once you join
              our revenue cycle management course, our placement team works with
              you from your first mock interview until you join your first
              company.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {placementSteps.map((step, i) => (
                <div
                  key={i}
                  className="rounded-[22px] bg-[#f6fafb] border border-[#cdeff3] p-5"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-[#097D8A] text-white text-xs font-semibold mb-2">
                    Step {i + 1}
                  </span>
                  <p className="text-base font-semibold text-[#0f172a] mb-1">
                    {step.title}
                  </p>
                  <p className="text-sm text-[#334155] m-0">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transition Notch ("Start Your RCM Career with ThoughtFlows") */}
          <div className="text-center pt-4">
            <p className="text-2xl sm:text-4xl font-semibold text-[#097D8A] mb-6">
              Start Your RCM Career with ThoughtFlows
            </p>
            <div className="rcm-notch-wrap flex justify-center">
              <div className="rcm-notch-circle">
                <ArrowDown className="w-7 h-7 text-[#f59e0b]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SOLID TEAL CONVERSION SECTION (#097D8A): Who Can Join + Meet Your Trainers + Large APPLY NOW */}
      <section className="rcm-section-radius bg-[#097D8A] text-white pt-20 pb-24 px-4 z-50">
        <div className="max-w-6xl mx-auto space-y-14">
          {/* Who can join + Large Apply Now CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="text-lg sm:text-2xl text-[#7ee3ec] font-medium">
                  Eligibility Criteria
                </div>
                <h2 className="rcm-h2 text-3xl sm:text-5xl text-white mt-1">
                  Who can join
                </h2>
              </div>

              <p className="text-white/95 text-base sm:text-lg m-0">
                You don't need a medical background to join the revenue cycle
                management course. The course suits:
              </p>

              <ul className="space-y-2.5 m-0 p-0 list-none">
                {eligibilityProfiles.map((profile, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-white/95 text-base"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#f59e0b] text-[#062447] flex items-center justify-center shrink-0 mt-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                    <span>{profile}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="inline-flex items-center gap-3 px-8 py-5 rounded-[22px] bg-[#f59e0b] hover:bg-[#d97706] text-[#062447] text-xl font-semibold shadow-xl border-0 transition-colors"
                >
                  APPLY NOW
                  <ArrowUpRight className="w-6 h-6" />
                </button>
                <a
                  href="https://wa.me/919384576852"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-[22px] bg-[#25D366] hover:bg-[#1fb858] text-white text-base font-semibold shadow-lg no-underline transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rcm-photo-60 shadow-2xl h-[340px] sm:h-[400px] border-4 border-white/25">
                <img
                  src={rcmTrainingImg}
                  alt="Graduates and professionals training for RCM roles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Meet your trainers */}
          <div>
            <h2 className="rcm-h2 text-3xl sm:text-4xl text-white mb-2">
              Meet your trainers
            </h2>
            <p className="text-white/90 mb-7">
              Our trainers are certified professionals who have worked in US
              healthcare billing and coding.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[29px] bg-white text-[#0f172a] p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <img
                  src={keerthikaImg}
                  alt="Keerthika - Training Manager, ThoughtFlows"
                  className="w-24 h-24 rounded-[22px] object-cover shrink-0"
                />
                <div>
                  <p className="text-lg font-semibold text-[#0f172a] mb-1">
                    Keerthika – Training Manager, ThoughtFlows
                  </p>
                  <p className="text-sm font-semibold text-[#097D8A] mb-2">
                    CPC and CPMA certified · 6 years of training experience
                  </p>
                  <p className="text-sm text-[#334155] m-0">
                    Leads curriculum quality and trainer standards across
                    ThoughtFlows programmes.
                  </p>
                </div>
              </div>

              <div className="rounded-[29px] bg-white text-[#0f172a] p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <img
                  src={rcmTrainerImg}
                  alt="RCM and AR Domain Specialist at ThoughtFlows"
                  className="w-24 h-24 rounded-[22px] object-cover shrink-0"
                />
                <div>
                  <p className="text-lg font-semibold text-[#0f172a] mb-1">
                    RCM &amp; AR Domain Specialists
                  </p>
                  <p className="text-sm font-semibold text-[#097D8A] mb-2">
                    CPB / CPC certified · US Healthcare Billing &amp; AR Veterans
                  </p>
                  <p className="text-sm text-[#334155] m-0">
                    Dedicated RCM practitioners with hands-on experience in US
                    payer follow-up, denial appeals, and claim resolution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHITE SECTION: Frequently Asked Questions + THOUGHTFLOWS OFFERS Related Courses */}
      <section className="rcm-section-radius bg-white pt-16 pb-20 px-4 z-[60]">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Frequently asked questions */}
          <div className="max-w-4xl mx-auto">
            <h2 className="rcm-h2 text-3xl sm:text-4xl text-[#0f172a] text-center mb-8">
              Frequently asked questions
            </h2>

            <div>
              {faqItems.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="rcm-accordion-row">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 bg-transparent border-0 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-semibold text-[#0f172a]">
                        {faq.q}
                      </span>
                      <span className="w-7 h-7 rounded-full border border-[#64748b] flex items-center justify-center text-[#0f172a] shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-4 text-[#334155] text-sm sm:text-base leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* THOUGHTFLOWS OFFERS */}
          <div>
            <p className="text-3xl sm:text-5xl font-semibold text-center uppercase text-[#0f172a] tracking-tight mb-10">
              THOUGHTFLOWS OFFERS
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {relatedOffers.map((offer, idx) => (
                <div key={idx} className="rcm-offer-card">
                  <div className="rcm-offer-corner">
                    <span className="rcm-offer-arrow-circle">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  <div>
                    <div className="w-12 h-12 rounded-full bg-white text-[#097D8A] flex items-center justify-center mb-4">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <p className="text-xl font-semibold uppercase text-white mb-3 pr-10">
                      {offer.title}
                    </p>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f59e0b] text-[#062447] text-xs font-semibold mb-3">
                      <Clock className="w-3.5 h-3.5" />
                      {offer.duration}
                    </span>
                    <p className="text-xs uppercase tracking-wider text-[#7ee3ec] font-semibold mb-2">
                      {offer.mode}
                    </p>
                    <p className="text-sm text-white/95 mb-6">{offer.desc}</p>
                  </div>

                  <Link
                    to={offer.path}
                    className="w-full py-2.5 px-4 rounded-full bg-white text-[#097D8A] hover:bg-[#eaf8fa] text-center text-sm font-semibold no-underline transition-colors"
                  >
                    EXPLORE MORE DETAILS
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p className="text-sm text-[#334155] mb-3">
                Call / WhatsApp:{" "}
                <a
                  href="tel:+919384576852"
                  className="text-[#097D8A] font-semibold underline"
                >
                  +91 93845 76852
                </a>{" "}
                · Email:{" "}
                <a
                  href="mailto:info@thoughtflows.in"
                  className="text-[#097D8A] font-semibold underline"
                >
                  info@thoughtflows.in
                </a>
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-[10px] bg-[#062447] hover:bg-[#0b3a66] text-white font-semibold no-underline transition-colors"
              >
                CONTACT US
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RCM;
