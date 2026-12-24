import React, { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  Award,
  Users,
  Layers,
  ArrowRight,
  Monitor,
  CheckCircle2,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import Meta from '../Meta';
import { PopupContext } from '../context/PopupContext';
import './CoimbatoreLanding.css';
import './common/CbeArchHero.css';

import heroImg from '../images/chennai/chennai-banner-landmarks.jpg';
import trainersImg from '../images/chennai/chennai-online-curriculum.jpg';
import whyImg from '../images/chennai/chennai-landmarks-rcm.jpg';
import placementImg from '../images/chennai/chennai-placement-career.jpg';

const WHATSAPP_URL = 'https://wa.me/919384576852';

const ChennaiLanding = () => {
  const { setIsOpen } = useContext(PopupContext);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.cbe-lp .reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const heroStats = [
    { num: '35,000+', label: 'Students Certified', icon: Users },
    { num: '30,000+', label: 'Students Placed', icon: Award },
    { num: '14', label: 'Branches Across India', icon: Layers },
    { num: '100% Live', label: 'Online Interactive Classes', icon: Monitor },
  ];

  const sectionNav = [
    { id: 'why-chennai', label: 'Why Medical Coding' },
    { id: 'who-can-join', label: 'Who Can Join' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'comparison', label: 'Compare Institutes' },
    { id: 'live-online', label: 'Live Online' },
    { id: 'batches', label: 'Batch Timings' },
    { id: 'faqs', label: 'FAQs' },
  ];

  const careerBenefits = [
    {
      title: 'Non-clinical healthcare job',
      desc: 'Work in healthcare with no direct patient care.',
    },
    {
      title: 'Open to all graduates',
      desc: 'Arts, commerce, science, engineering and life sciences, with no healthcare background needed.',
    },
    {
      title: 'Globally recognised certification',
      desc: 'AAPC’s CPC credential is valued by employers in India and abroad.',
    },
    {
      title: 'Growing medical coding jobs in Chennai',
      desc: 'RCM and healthcare companies in the city hire certified coders regularly.',
    },
    {
      title: 'Salary growth',
      desc: 'Pay rises as you gain experience and add certifications.',
    },
    {
      title: 'Work flexibility',
      desc: 'Remote and hybrid roles open up after some experience.',
    },
    {
      title: 'Long-term growth',
      desc: 'Move into coding audit, quality, CDI or RCM leadership roles.',
    },
  ];

  const eligibleProfiles = [
    {
      icon: '🩺',
      title: 'Life Science & Paramedical Graduates',
      desc: 'Graduates with degrees in Nursing, Pharmacy, Microbiology, Biotechnology, Physiotherapy, Zoology, Botany, etc. can use the knowledge they already have to get started in coding.',
    },
    {
      icon: '🎓',
      title: 'Arts, Commerce & Science Graduates',
      desc: 'Graduates with a BA, BCom, BBA, BSc, BCA, or other degree can also get into the health care field by taking our courses. We explain everything from the ground up.',
    },
    {
      icon: '💻',
      title: 'Engineering & IT Graduates',
      desc: 'Engineering and IT graduates can also get into the health care revenue cycle management and health information technology fields in Chennai.',
    },
    {
      icon: '🚀',
      title: 'Freshers / Just Graduated',
      desc: 'Just graduated? Medical coding is a good option to consider. There are recognized certifications you can obtain, and we assist students with job placement.',
    },
    {
      icon: '💼',
      title: 'Working Professionals',
      desc: "If you're currently employed, you can take one of our evening or weekend online classes.",
    },
    {
      icon: '🏡',
      title: 'Women Re-entering the Workforce',
      desc: 'Women looking to re-enter the work force can take our online classes to learn medical coding from home.',
    },
  ];

  const curriculumModules = [
    'Medical Terminology',
    'Anatomy & Physiology Basics',
    'Coding Concepts & Healthcare Documentation',
    'Official Coding Guidelines',
    'ICD-10-CM Diagnosis Coding',
    'CPT Procedure Coding',
    'HCPCS Level II & Modifiers',
    'Medical Billing & Revenue Cycle Management (RCM)',
    'Live Chart Practice with Real Case Studies',
    'CPC Exam Preparation & Mock Tests',
  ];

  const comparisonRows = [
    {
      check: 'Trainer credentials',
      thoughtflows: 'AAPC-certified trainers with CPC and CPMA credentials and 10+ years in coding and auditing',
      why: 'You learn the accuracy standards that employers and auditors expect',
    },
    {
      check: 'Class format',
      thoughtflows: 'Live, interactive online classes, not pre-recorded videos',
      why: 'You can ask questions and clear doubts the moment they come up',
    },
    {
      check: 'Practical training',
      thoughtflows: 'Live chart coding on real case studies with trainer guidance',
      why: 'Recruiters test chart coding, not theory',
    },
    {
      check: 'CPC exam preparation',
      thoughtflows: 'Section-wise CPC coaching plus regular mock exams under exam conditions',
      why: 'You walk into the CPC exam knowing you’re ready',
    },
    {
      check: 'Proven results',
      thoughtflows: '35,000+ students certified and 30,000+ placed',
      why: 'Numbers show what a course actually delivers',
    },
    {
      check: 'Placement support',
      thoughtflows: 'Dedicated HR team for resumes, interview preparation and job connections',
      why: 'You get help until you’re hired, not just until the course ends',
    },
    {
      check: 'Scale and stability',
      thoughtflows: 'A national academy with 14 branches across India',
      why: 'An established institute keeps its trainers, material and placement network up to date',
    },
    {
      check: 'Flexibility',
      thoughtflows: 'Morning, evening and weekend online batches',
      why: 'You can train without quitting your job or studies',
    },
  ];

  const advantages = [
    {
      icon: '🏛️',
      title: 'National academy, local convenience',
      text: 'The trainers, study material and placement network behind 14 branches, with no daily travel across Chennai.',
    },
    {
      icon: '🔍',
      title: 'Trainers who audit, not just teach',
      text: 'Our CPMA-certified trainers have checked real coding work, so they train you to code accurately the first time.',
    },
    {
      icon: '📋',
      title: 'Practice that matches the job',
      text: 'You code real charts in class, the same work you’ll do on day one at an RCM company.',
    },
    {
      icon: '🧭',
      title: 'One path from basics to job',
      text: 'Fundamentals, chart practice, CPC preparation, mock exams, interview preparation and placement support, all with one academy.',
    },
    {
      icon: '🌐',
      title: 'Placement reach beyond one city',
      text: 'With 30,000+ students placed, our connections cover employers in Chennai, across India and abroad.',
    },
    {
      icon: '🤝',
      title: 'Support after the course',
      text: 'Our HR team stays with you through resumes, interviews and job applications.',
    },
  ];

  const liveOnlinePoints = [
    'Live classes to ask questions and participate in discussions to clear up any confusion',
    'Do charts online with the instructor giving you feedback on your work',
    'Instructors have more time to assist each student with smaller class sizes',
    'All you need is a computer with internet access to participate from wherever you are',
    'New classes start regularly so you can choose one that best fits your schedule',
    "You'll have the same instructors and job placement assistance as students attending class in person.",
  ];

  const commonDoubts = [
    {
      q: '“Is online training as effective as a classroom?”',
      a: 'Yes, when it is live. Every ThoughtFlows class is taught live by a certified trainer, with the same syllabus, chart practice and mock exams as our classroom batches.',
    },
    {
      q: '“How will I clear my doubts if I’m not in a classroom?”',
      a: 'You ask during the live session, just as you would in a classroom. Trainers review your chart coding and guide you in real time.',
    },
    {
      q: '“What do I need to join?”',
      a: 'A laptop or desktop, a stable internet connection and a commitment to attend your batch regularly.',
    },
    {
      q: '“Can I talk to someone before I decide?”',
      a: 'Yes. Book a free career guidance session and ask about the course, trainers, batches and placements before you enrol.',
    },
  ];

  const journeySteps = [
    'Attend a free online career guidance session',
    'Enrol in the live online training program',
    'Learn medical coding fundamentals',
    'Practise real coding scenarios on live charts',
    'Prepare for CPC certification with mock exams',
    'Attend interview preparation sessions',
    'Get placement support',
  ];

  const batchTimings = [
    {
      icon: '🌅',
      title: 'Morning batches',
      desc: 'For full-time learners who want dedicated daytime training',
    },
    {
      icon: '🌆',
      title: 'Evening batches',
      desc: 'For working professionals who want to learn after office hours',
    },
    {
      icon: '📅',
      title: 'Weekend batches',
      desc: 'For anyone with a busy weekday schedule',
    },
  ];

  const faqs = [
    {
      q: 'Does ThoughtFlows have a branch in Chennai?',
      a: 'Not right now. Students in Chennai attend our live online medical coding course. You have the same instructors, live chart practice, CPC exam prep, and job placement assistance as students at our 14 locations in India.',
    },
    {
      q: 'Which is the best medical coding institute in Chennai for online training?',
      a: 'Look for AAPC-certified trainers, live instruction, real chart practice, and CPC practice exams. ThoughtFlows has 14 locations in India and has certified over 35,000 students, of which over 30,000 have been placed.',
    },
    {
      q: 'What will I learn in your medical coding training in Chennai?',
      a: 'You begin with medical terminology, anatomy and coding guidelines, and then move on to coding with ICD-10-CM, CPT and HCPCS. You also get to do live chart coding, learn some basic RCM and take mock exams to prepare for the CPC exam.',
    },
    {
      q: 'Can non-science graduates join?',
      a: 'Sure, people from any background can join, including the arts, commerce and engineering. We start from the beginning to teach anatomy and medical terminology.',
    },
    {
      q: 'Is CPC certification required to get a medical coding job in Chennai?',
      a: "You don't have to get this credential for every job, but having AAPC's CPC does increase your chances of landing a higher paying job, and is recognized internationally. Every student receives full preparation to take the CPC exam.",
    },
    {
      q: 'Do you offer CPC training in Chennai?',
      a: "Yes, our CPC course in Chennai is taught live online. You'll get instruction on each section of the exam from CPC certified instructors, do chart practice, and take mock exams.",
    },
    {
      q: 'Will you help me get medical coding jobs in Chennai?',
      a: 'Yes. Students have access to all the same placement assistance as on-campus students to create their resume, prepare for interviews, and get advice from HR professionals. We have connections with healthcare and RCM companies in Chennai, throughout India, and internationally.',
    },
    {
      q: 'What batch timings are available?',
      a: 'We offer morning, evening and weekend online batches, so freshers and working professionals can learn at a time that suits them.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const Icon = ({ name }) => {
    const paths = {
      check: <polyline points="20 6 9 17 4 12" />,
      arrow: (
        <>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </>
      ),
      plus: (
        <>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </>
      ),
    };
    return (
      <svg
        className="cbe-ico"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paths[name]}
      </svg>
    );
  };

  const SectionHead = ({ eyebrow, title, desc, center }) => (
    <div className={`cbe-head reveal ${center ? 'center' : ''}`}>
      {eyebrow && <span className="cbe-eyebrow">{eyebrow}</span>}
      <h2 className="cbe-h2">{title}</h2>
      {desc && <p className="cbe-lead">{desc}</p>}
    </div>
  );

  return (
    <div className="cbe-lp city-lp-fonts">
      <Meta
        title="Medical Coding Institute in Chennai (Online) | ThoughtFlows"
        description="Looking for a medical coding institute in Chennai? Join ThoughtFlows’ live online classes with CPC prep, chart practice and placement support."
        canonical="https://www.thoughtflows.in/medical-coding-institute-in-chennai"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* ================= HERO ================= */}
      <section className="tfa-hero">
        <div className="tfa-hero-inner">
          <motion.div
            className="tfa-hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="tfa-hero-pill">
              <Monitor size={14} /> Live Online Classes · Chennai &amp; Tamil Nadu
            </span>

            <h1 className="tfa-hero-title">
              Medical Coding Institute in <span className="tfa-hero-accent">Chennai</span> – Live Online Training by ThoughtFlows
            </h1>

            <p className="tfa-hero-sub">
              Learn from home. Get CPC certified. Get placement support.
            </p>
            <span className="tfa-hero-rule" aria-hidden="true" />

            <p style={{ color: '#334155', fontSize: '15.5px', lineHeight: 1.7, marginBottom: '22px' }}>
              Looking for a medical coding institute in Chennai that fits your schedule? ThoughtFlows Medical Coding Academy provides live online medical coding classes to students in Chennai and throughout Tamil Nadu. You attend class in real time with AAPC certified instructors to work on actual patient records to prepare for the CPC exam. With over 35,000 students certified and 30,000 of those placed, ThoughtFlows has a proven track record to get you the training you need to succeed in medical coding.
            </p>

            <div className="tfa-hero-actions">
              <button
                type="button"
                className="tfa-btn tfa-btn-primary"
                onClick={() => setIsOpen(true)}
              >
                Book a Free Career Guidance Session <ArrowRight size={17} />
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tfa-btn tfa-btn-ghost"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>

            <p style={{ fontSize: '13px', color: '#64748b', marginTop: '14px', marginBottom: '12px' }}>
              Written by <strong>Bhanumathy P</strong>, CEO, ThoughtFlows Medical Coding Academy · Reviewed by <strong>Keerthika</strong>, Training Manager (CPC, CPMA)
            </p>

            <ul className="tfa-hero-features">
              <li>ICD-10-CM</li>
              <li>CPT</li>
              <li>HCPCS Level II</li>
              <li>AAPC CPC Prep</li>
            </ul>
          </motion.div>

          <motion.div
            className="tfa-hero-media"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          >
            <span className="tfa-hero-frame" aria-hidden="true" />
            <div className="tfa-hero-photo">
              <img
                src={heroImg}
                alt="Chennai student attending ThoughtFlows live online medical coding class"
                fetchpriority="high"
              />
            </div>
            <div className="tfa-hero-badge">
              <span className="tfa-hero-badge-icon">
                <Monitor size={16} />
              </span>
              <div>
                <strong>100% Live Online Training</strong>
                <small>Real-time AAPC CPC &amp; CPMA Instructors</small>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= TRUST BAR ================= */}
      <section className="cbe-lux-after-banner">
        <div className="cbe-lux-container">
          <div className="cbe-lux-footer-bar" style={{ marginTop: 0 }}>
            <div className="cbe-lux-trust-items">
              {heroStats.map((s, i) => {
                const StatIcon = s.icon;
                return (
                  <span className="cbe-lux-trust-item" key={i}>
                    <StatIcon size={17} /> {s.num} {s.label}
                  </span>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="cbe-lux-explore-btn"
              style={{ border: 'none', cursor: 'pointer' }}
            >
              Book Career Guidance <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* In-page navigation */}
      <div className="cbe-subnav">
        <div className="cbe-wrap cbe-subnav-inner">
          {sectionNav.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </div>
      </div>

      {/* ================= WHY MEDICAL CODING IS GROWING IN CHENNAI ================= */}
      <section className="cbe-section" id="why-chennai">
        <div className="cbe-wrap">
          <div className="cbe-split">
            <div className="cbe-copy reveal">
              <span className="cbe-eyebrow">Chennai Healthcare &amp; RCM</span>
              <h2 className="cbe-h2">Why Medical Coding Is Growing in Chennai</h2>
              <p>
                Chennai has many large multi-specialty hospitals, and a thriving medical tourism industry. There are also many healthcare revenue cycle management (RCM) companies located there. These companies code and bill medical claims for hospitals and insurers in the U.S. and other countries. As a result, they have a constant need for more medical coders.
              </p>
              <p>
                More and more people in Chennai are looking into medical coding to find employment in the healthcare field. Taking medical coding classes allows a person to work in this field relatively easily, and from an office. With ThoughtFlows&apos; live online classes, you can do your training from home in Anna Nagar, Velachery, Tambaram, Porur, on OMR, or anywhere else in Chennai, and not have to spend a lot of time each day commuting.
              </p>
            </div>
            <div className="cbe-media reveal">
              <img
                src={whyImg}
                alt="Medical coding career growth in Chennai healthcare and RCM companies"
              />
              <div className="cbe-media-tag">
                <span>🏥</span>
                <div>
                  <small>Learn From Home</small>
                  <strong>Anna Nagar · Velachery · Tambaram · Porur · OMR</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Benefits of a Medical Coding Career */}
          <div style={{ marginTop: '64px' }}>
            <SectionHead
              eyebrow="Career Benefits"
              title="Benefits of a Medical Coding Career for Chennai Students"
              desc="Medical coders turn doctors’ notes on diagnoses, procedures and treatments into standard codes using ICD-10-CM, CPT and HCPCS. Hospitals and insurance companies use these codes for billing and reimbursement. Here is why so many Chennai graduates are choosing this career:"
            />
            <div className="cbe-why-grid">
              {careerBenefits.map((b, idx) => (
                <div className="cbe-why reveal" key={idx}>
                  <div className="cbe-why-top">
                    <span className="cbe-why-ico">
                      <CheckCircle2 size={22} color="#0e8796" />
                    </span>
                    <span className="cbe-why-num">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHO CAN JOIN ================= */}
      <section className="cbe-section cbe-tint" id="who-can-join">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Eligibility"
            title="Who Can Join Our Medical Coding Classes in Chennai?"
            desc="Anyone can start a career in medical coding. Our medical coding classes in Chennai cover all the basics, including anatomy and medical terminology, so you don't need any experience in the health care field."
          />
          <div className="cbe-why-grid">
            {eligibleProfiles.map((item, idx) => (
              <div className="cbe-why reveal" key={idx}>
                <div className="cbe-why-top">
                  <span className="cbe-why-ico">{item.icon}</span>
                  <span className="cbe-why-num">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CURRICULUM ================= */}
      <section className="cbe-section" id="curriculum">
        <div className="cbe-wrap">
          <div className="cbe-split">
            <div className="cbe-media reveal">
              <img
                src={trainersImg}
                alt="AAPC CPC and CPMA certified trainers teaching live online medical coding"
              />
              <div className="cbe-media-tag">
                <span>📘</span>
                <div>
                  <small>Latest Code Sets</small>
                  <strong>ICD-10-CM · CPT · HCPCS Level II</strong>
                </div>
              </div>
            </div>
            <div className="cbe-copy reveal">
              <span className="cbe-eyebrow">Syllabus &amp; Modules</span>
              <h2 className="cbe-h2">What You’ll Learn in Our Online Medical Coding Training</h2>
              <p>Our step-by-step medical coding training for Chennai students covers:</p>
              <ul className="cbe-checklist">
                {curriculumModules.map((mod, idx) => (
                  <li key={idx}>
                    <span className="cbe-check">
                      <Icon name="check" />
                    </span>
                    {mod}
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: '16px', fontWeight: 600, color: '#0b3a66' }}>
                Every module is taught live online, with the latest ICD-10-CM, CPT and HCPCS code sets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHENNAI STUDENTS CHOOSE THOUGHTFLOWS ================= */}
      <section className="cbe-section cbe-dark">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Proven Track Record"
            title="Why Chennai Students Choose ThoughtFlows as Their Medical Coding Institute"
            desc="ThoughtFlows has certified over 35,000 students in medical coding and placed over 30,000 of them. With 14 branches across India, we bring the same proven training and placement system to Chennai students through live online classes."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '24px',
              marginTop: '32px',
            }}
          >
            {[
              { value: '35,000+', label: 'Students Certified' },
              { value: '30,000+', label: 'Students Placed' },
              { value: '14', label: 'Branches Across India' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="reveal"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(126, 227, 236, 0.25)',
                  borderRadius: '18px',
                  padding: '32px 24px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 'clamp(32px, 4vw, 44px)',
                    fontWeight: 800,
                    color: '#7ee3ec',
                    lineHeight: 1.1,
                    marginBottom: '8px',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '16px', fontWeight: 600, color: '#ffffff' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPARISON TABLE ================= */}
      <section className="cbe-section cbe-tint" id="comparison">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Institute Checklist"
            title="ThoughtFlows vs Other Medical Coding Institutes in Chennai"
            desc="Chennai has many medical coding institutes, and choosing the wrong one can cost you months. Before you join any medical coding institute in Chennai, compare it on these points:"
          />

          <div
            className="reveal"
            style={{
              overflowX: 'auto',
              background: '#ffffff',
              borderRadius: '18px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 12px 32px -12px rgba(15, 23, 42, 0.1)',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: '720px',
                textAlign: 'left',
              }}
            >
              <thead>
                <tr style={{ background: '#0b3a66', color: '#ffffff' }}>
                  <th style={{ padding: '16px 20px', fontWeight: 700, fontSize: '14.5px' }}>
                    What to check before you join
                  </th>
                  <th style={{ padding: '16px 20px', fontWeight: 700, fontSize: '14.5px' }}>
                    What ThoughtFlows offers
                  </th>
                  <th style={{ padding: '16px 20px', fontWeight: 700, fontSize: '14.5px' }}>
                    Why it matters for you
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: idx < comparisonRows.length - 1 ? '1px solid #e2e8f0' : 'none',
                      background: idx % 2 === 1 ? '#f8fafc' : '#ffffff',
                    }}
                  >
                    <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a', verticalAlign: 'top' }}>
                      {row.check}
                    </td>
                    <td style={{ padding: '16px 20px', color: '#0e8796', fontWeight: 600, verticalAlign: 'top' }}>
                      {row.thoughtflows}
                    </td>
                    <td style={{ padding: '16px 20px', color: '#334155', verticalAlign: 'top' }}>
                      {row.why}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cbe-note cbe-note-info reveal" style={{ marginTop: '24px' }}>
            <span className="cbe-note-ico">💡</span>
            <p>
              <strong>Tip:</strong> Ask every institute for its trainers’ credentials, a sample of its chart practice and its placement record before you enrol. You can ask ThoughtFlows all three in a free career guidance session.
            </p>
          </div>
        </div>
      </section>

      {/* ================= THE THOUGHTFLOWS ADVANTAGE ================= */}
      <section className="cbe-section">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Why ThoughtFlows"
            title="The ThoughtFlows Advantage: More Than Just a Medical Coding Institute in Chennai"
            desc="Unlike a single-centre institute, ThoughtFlows gives Chennai students the strength of a national academy, delivered live to your screen."
          />
          <div className="cbe-why-grid">
            {advantages.map((item, idx) => (
              <div className="cbe-why reveal" key={idx}>
                <div className="cbe-why-top">
                  <span className="cbe-why-ico">{item.icon}</span>
                  <span className="cbe-why-num">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LIVE ONLINE CLASSES ================= */}
      <section className="cbe-section cbe-tint" id="live-online">
        <div className="cbe-wrap">
          <div className="cbe-split">
            <div className="cbe-copy reveal">
              <span className="cbe-eyebrow">Interactive Format</span>
              <h2 className="cbe-h2">Live Online Medical Coding Classes for Chennai Students</h2>
              <p>
                Our medical coding training in Chennai runs fully online, so you get expert training without battling city traffic. These are not recorded videos. Every class is a live session with a trainer.
              </p>
              <ul className="cbe-checklist">
                {liveOnlinePoints.map((pt, idx) => (
                  <li key={idx}>
                    <span className="cbe-check">
                      <Icon name="check" />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: '16px', color: '#334155', fontWeight: 500 }}>
                For Chennai learners, online training saves hours of daily travel and lets you keep your job or studies going while you train.
              </p>
            </div>
            <div className="cbe-media reveal">
              <img
                src={placementImg}
                alt="Medical coding placement support and live online training for Chennai students"
              />
              <div className="cbe-media-tag">
                <span>🎯</span>
                <div>
                  <small>Not Pre-Recorded</small>
                  <strong>Live Interactive Classes + Real-Time Chart Feedback</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMMON DOUBTS ================= */}
      <section className="cbe-section">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Online Learning Clarity"
            title="Common Doubts About Learning Medical Coding Online, Answered"
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '22px',
            }}
          >
            {commonDoubts.map((item, idx) => (
              <div
                key={idx}
                className="cbe-why reveal"
                style={{ padding: '26px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: '#0e8796' }}>
                  <ShieldCheck size={20} />
                  <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Question {idx + 1}
                  </span>
                </div>
                <h3 style={{ marginBottom: '10px' }}>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= YOUR MEDICAL CODING JOURNEY ================= */}
      <section className="cbe-section cbe-tint">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Step-by-Step Roadmap"
            title="Your Medical Coding Journey with ThoughtFlows"
            desc="Every step is planned to get you from your first counselling call to your first job offer, all online:"
          />
          <ol className="cbe-path cbe-path-light">
            {journeySteps.map((step, idx) => (
              <li className="reveal" key={idx}>
                <span className="cbe-path-step">Step {idx + 1}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= BATCH TIMINGS ================= */}
      <section className="cbe-section" id="batches">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Flexible Schedules"
            title="Online Batch Timings That Fit Your Life"
            desc="Our online medical coding training offers flexible batches for students and working professionals across Chennai and Tamil Nadu."
          />
          <div className="cbe-batch-grid">
            {batchTimings.map((b, idx) => (
              <div className="cbe-batch reveal" key={idx}>
                <span className="cbe-batch-ico">{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQS & CLOSING CTA ================= */}
      <section className="cbe-section cbe-tint" id="faqs">
        <div className="cbe-wrap cbe-faq-wrap">
          <SectionHead
            center
            eyebrow="FAQs"
            title="Frequently Asked Questions"
          />
          <div className="cbe-faq">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`cbe-faq-item ${isOpen ? 'open' : ''}`} key={idx}>
                  <button
                    className="cbe-faq-q"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <h3>{faq.q}</h3>
                    <span className="cbe-faq-toggle">
                      <Icon name="plus" />
                    </span>
                  </button>
                  {isOpen && <div className="cbe-faq-a">{faq.a}</div>}
                </div>
              );
            })}
          </div>

          {/* Closing CTA */}
          <div className="cbe-cta reveal">
            <div className="cbe-cta-glow" aria-hidden="true" />
            <div className="cbe-cta-text">
              <span className="cbe-eyebrow light">Get Started Today</span>
              <h3>Start Your Medical Coding Career with ThoughtFlows</h3>
              <p>
                Looking for a trusted medical coding institute in Chennai that you can join from home? ThoughtFlows Medical Coding Academy provides comprehensive live online training in many areas to prepare you for a career in medical coding. Topics include ICD-10-CM, CPT and HCPCS coding, as well as preparation for the CPC exam.
              </p>
              <p style={{ marginTop: '10px' }}>
                Instruction is given by certified coders using actual patient records. Once you&apos;ve completed the training, you&apos;ll also receive assistance with finding a job, in Chennai, elsewhere in India, or even overseas.
              </p>
              <div className="cbe-cta-numbers" style={{ marginTop: '16px' }}>
                Have questions? Book a free online career guidance session today.
                <br />
                <Phone size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
                Call / WhatsApp: <a href="tel:+919384576852" style={{ color: '#7ee3ec', textDecoration: 'none' }}>+91 93845 76852</a> ·{' '}
                <Mail size={14} style={{ display: 'inline', verticalAlign: '-2px', margin: '0 6px' }} />
                Email: <a href="mailto:info@thoughtflows.in" style={{ color: '#7ee3ec', textDecoration: 'none' }}>info@thoughtflows.in</a>
              </div>
            </div>
            <div className="cbe-cta-actions">
              <button onClick={() => setIsOpen(true)} className="cbe-btn cbe-btn-white">
                Book a Free Career Guidance Session <Icon name="arrow" />
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cbe-btn cbe-btn-ghost"
              >
                <MessageCircle size={17} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChennaiLanding;
