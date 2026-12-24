import React, { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  Award,
  Users,
  BookOpen,
  Calendar,
  ArrowRight,
  Monitor,
  MessageCircle,
  Star,
  ExternalLink,
} from 'lucide-react';
import Meta from '../Meta';
import { PopupContext } from '../context/PopupContext';
import './CoimbatoreLanding.css';
import './common/CbeArchHero.css';

import heroImg from '../images/bangalore/bangalore-banner-landmarks.jpg';
import landmarksImg from '../images/bangalore/bangalore-landmarks-tech.jpg';
import curriculumImg from '../images/chennai/chennai-online-curriculum.jpg';
import careerImg from '../images/bangalore/bangalore-career-rcm.jpg';

const WHATSAPP_URL = 'https://wa.me/919384576852';

const BangaloreLanding = () => {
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
    { num: '35,000+', label: 'Students Trained', icon: Users },
    { num: '30,000+', label: 'Placement Achievements', icon: Award },
    { num: '90+', label: 'Courses', icon: BookOpen },
    { num: 'Since 2016', label: 'Proven Track Record', icon: Calendar },
  ];

  const sectionNav = [
    { id: 'courses-fees', label: 'Courses & Fees' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'batches', label: 'Batch Timings' },
    { id: 'curriculum', label: 'What You Learn' },
    { id: 'eligibility', label: 'Who Can Join' },
    { id: 'careers', label: 'Career Opportunities' },
    { id: 'reviews', label: 'Student Reviews' },
    { id: 'faqs', label: 'FAQs' },
  ];

  const courseFees = [
    {
      cert: 'CPC (Certified Professional Coder)',
      who: 'Beginners, professional and outpatient coding',
      duration: '45 days',
      fee: '₹15,000',
    },
    {
      cert: 'CIC (Certified Inpatient Coder)',
      who: 'Hospital inpatient coding',
      duration: '60 days',
      fee: '₹23,000',
    },
    {
      cert: 'CPMA (Certified Professional Medical Auditor)',
      who: 'Experienced coders moving into auditing',
      duration: '60 days',
      fee: '₹20,000',
    },
    {
      cert: 'CRC (Certified Risk Adjustment Coder)',
      who: 'Risk adjustment coding',
      duration: '45 days',
      fee: '₹15,000',
    },
    {
      cert: 'CPB (Certified Professional Biller)',
      who: 'Medical billing',
      duration: '45 days',
      fee: '₹15,000',
    },
  ];

  const howItWorksPoints = [
    'During the live classes you are able to ask the instructor questions.',
    'You are given medical records to code using the guidelines you have been taught.',
    'You should also do mock tests to assess your coding ability prior to the exam.',
    'If you have any questions along the way the instructors are there to assist you.',
  ];

  const batchTimings = [
    {
      icon: '🌅',
      title: 'Weekday morning',
      desc: '9:00 AM to 11:00 AM, and 11:00 AM to 1:00 PM',
    },
    {
      icon: '🌆',
      title: 'Weekday evening',
      desc: '5:00 PM to 7:00 PM',
    },
    {
      icon: '📅',
      title: 'Weekend',
      desc: '9:00 AM to 1:00 PM, and 2:00 PM to 6:00 PM',
    },
  ];

  const learningPoints = [
    'Learn how to read various types of health care records to assign the appropriate codes for diagnoses, procedures and services rendered.',
    'Medical Terminology and Anatomy and Physiology are necessary to comprehend the information in health care records to assign codes.',
    'ICD-10-CM coding rules and guidelines must be learned to assign the correct diagnosis code.',
    'Procedures and services provided to a patient are coded using CPT.',
    'Some supplies and equipment, and other health care services, are coded using HCPCS Level II codes.',
    'Through various exercises, students will apply the coding rules to samples of health care documentation.',
  ];

  const eligibilityPoints = [
    'Students nearing the end of their studies, and graduates, in the life sciences, nursing, and pharmacy fields may be interested in medical coding. People with other degrees should inquire to see if they are eligible.',
    'You don’t need any coding experience to get started. Many people begin with the CPC.',
    'There are classes offered in the evenings and on weekends to accommodate people who work during the day.',
    'More experienced coders may wish to pursue one of the more advanced certifications, such as CIC, CRC, CPMA, or CPB.',
  ];

  const journeySteps = [
    'Schedule a free demo class to see first hand what our online classes are like.',
    'Tell us about yourself, including your education and career interests.',
    'From there, we will determine which program, CPC, CIC, CRC, CPMA or CPB, is best for you to pursue.',
    'Once you have enrolled in a program, you will participate in live online classes and code sample medical records.',
    'Prior to taking your certification exam, you will have the opportunity to take practice tests to assess your readiness.',
    'We also offer assistance with job placement, including help with your resume and preparing for interviews.',
  ];

  const careerRoles = [
    { programme: 'CPC', role: 'Medical coder, outpatient coder' },
    { programme: 'CIC', role: 'Inpatient coder' },
    { programme: 'CRC', role: 'Risk adjustment coder' },
    { programme: 'CPMA', role: 'Medical auditor (with experience)' },
    { programme: 'CPB', role: 'Medical billing specialist' },
  ];

  const reviews = [
    {
      quote:
        '"This is Lavanya from Bangalore. I have joined in Thoughtflows for AMCT course online. I had a great experience . The trainers were very cooperative. They made me understand each and every topic clearly. I am thankful to my wonderful and dedicated trainers."',
      author: 'lavanya naga , Google review',
      url: 'https://maps.app.goo.gl/YN6vJ6jRbCQkPG1J7',
    },
    {
      quote:
        '"I had a great experience at Thoughflows Academy. I\'m a online batch student, first I scared how I\'ll learn from online session but the trainers explain the topics very simple and practical way. If we ask doubts so many times also they will clear very calmly. Their regular mock tests will be very helpful to achieve good score and time maintaining in main exams. Thankyou to my Trainer and the entire team for the guidance. Special thanks to Gayathri mam from Saravanampatti branch."',
      author: 'mani amuthu n, Google review',
      url: 'https://maps.app.goo.gl/nMWzZvHtRoVdJszm6',
    },
    {
      quote:
        '"The online course was very informative, well-structured, and easy to understand. The topics were explained clearly, and the learning materials were useful. The course helped me improve my knowledge and gain new skills. The instructor\'s teaching style was effective and engaging. It was a valuable learning experience."',
      author: 'hari haran, Google review',
      url: 'https://maps.app.goo.gl/2D9fN9gnfK7ByQyW7',
    },
    {
      quote:
        '"I am *Shivane sree L N R* , a CPC student from the *9–11 Online Batch* . I am very happy and proud to share that I have scored *98% in my CPC examination*. I would like to sincerely thank each and every person and trainers who supported and guided me throughout my CPC journey."',
      author: 'SHIVANE SREE L N R, Google review',
      url: 'https://maps.app.goo.gl/EmVrkz9WrtKGDzx1A',
    },
  ];

  const faqs = [
    {
      q: 'Can I learn medical coding online from Bangalore?',
      a: 'Yes. ThoughtFlows Academy offers live online classes, allowing students across Bangalore to attend training from home.',
    },
    {
      q: 'What is the fee for a medical coding course in Bangalore?',
      a: 'Training fees range from ₹15,000 to ₹23,000, depending on the programme. Certification exam fees and study materials are charged separately.',
    },
    {
      q: 'How long does medical coding training take?',
      a: 'Our listed programmes run for 45 to 60 days, depending on the certification.',
    },
    {
      q: 'Does completing medical coding training automatically give me AAPC certification?',
      a: 'No. Training prepares you for the certification exam. You must meet the applicable eligibility requirements and pass the exam to earn the credential.',
    },
    {
      q: 'Does ThoughtFlows have a classroom in Bangalore?',
      a: 'No. Training for Bangalore students is fully online, so you can attend live classes from anywhere in the city.',
    },
    {
      q: 'Can freshers and non-science graduates join?',
      a: 'Freshers can explore CPC as a starting programme. Eligibility for other programmes depends on the certification requirements and your educational background.',
    },
    {
      q: 'How do I choose a medical coding institute in Bangalore?',
      a: 'Compare trainer experience, syllabus, practical sessions, total fees, genuine student reviews and the placement support offered. Attend a demo class before making your decision.',
    },
    {
      q: 'Does ThoughtFlows Academy offer placement support?',
      a: 'Yes. We provide placement assistance, resume support and interview guidance to help students prepare for job opportunities.',
    },
    {
      q: 'How can I join a free demo class?',
      a: 'Message us on WhatsApp at +91 93845 76852 to enquire about the free demo, course details and upcoming batches.',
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
        title="Medical Coding Training in Bangalore | Placement Assistance"
        description="Join live online medical coding classes in Bangalore with ThoughtFlows Academy. Explore CPC, CIC, CPMA, CRC and CPB fees, duration and syllabus. Book a free demo!"
        canonical="https://www.thoughtflows.in/medical-coding-course-bangalore"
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
              <Monitor size={14} /> Live Online Classes · Practical Training · Placement Assistance
            </span>

            <h1 className="tfa-hero-title">
              Medical Coding Training in <span className="tfa-hero-accent">Bangalore</span>
            </h1>

            <p className="tfa-hero-sub">
              Live Online Classes with Expert Trainers
            </p>
            <span className="tfa-hero-rule" aria-hidden="true" />

            <p style={{ color: '#0f172a', fontWeight: 700, fontSize: '16.5px', marginBottom: '10px' }}>
              Medical Coding Course in Bangalore with Live Online Classes and Placement Assistance
            </p>

            <p style={{ color: '#334155', fontSize: '15.5px', lineHeight: 1.7, marginBottom: '12px' }}>
              Our medical coding training in Bangalore is delivered through live online classes led by experienced trainers. Students get practical experience working with medical records, learn coding guidelines and prepare for certification exams through regular practice and mock tests.
            </p>

            <p style={{ color: '#334155', fontSize: '15.5px', lineHeight: 1.7, marginBottom: '22px' }}>
              ThoughtFlows Academy offers CPC, CIC, CPMA, CRC and CPB training programmes for Bangalore students, with flexible weekday and weekend batches. Students also receive placement assistance, resume support and interview guidance.
            </p>

            <div className="tfa-hero-actions">
              <button
                type="button"
                className="tfa-btn tfa-btn-primary"
                onClick={() => setIsOpen(true)}
              >
                Book a Free Demo Class <ArrowRight size={17} />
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

            <ul className="tfa-hero-features">
              <li>CPC</li>
              <li>CIC</li>
              <li>CPMA</li>
              <li>CRC</li>
              <li>CPB</li>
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
                alt="Bangalore student attending ThoughtFlows live online medical coding class"
                fetchpriority="high"
              />
            </div>
            <div className="tfa-hero-badge">
              <span className="tfa-hero-badge-icon">
                <Monitor size={16} />
              </span>
              <div>
                <strong>Live Online Classes · Bengaluru</strong>
                <small>Practical Training &amp; Placement Assistance</small>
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
              Book a Free Demo Class <ArrowRight size={15} />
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

      {/* ================= COURSES & FEES ================= */}
      <section className="cbe-section" id="courses-fees">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Programmes & Fees"
            title="Medical Coding Courses and Fees for Bangalore Students"
            desc="The medical coding course you choose will depend on your career goals and education. All classes are offered online to students in Bangalore. The following table shows the cost and length of each course. You may also pay by EMI."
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
                minWidth: '640px',
                textAlign: 'left',
              }}
            >
              <thead>
                <tr style={{ background: '#0b3a66', color: '#ffffff' }}>
                  <th style={{ padding: '16px 20px', fontWeight: 700, fontSize: '14.5px' }}>
                    Certification
                  </th>
                  <th style={{ padding: '16px 20px', fontWeight: 700, fontSize: '14.5px' }}>
                    Who should consider this course?
                  </th>
                  <th style={{ padding: '16px 20px', fontWeight: 700, fontSize: '14.5px' }}>
                    Duration
                  </th>
                  <th style={{ padding: '16px 20px', fontWeight: 700, fontSize: '14.5px' }}>
                    Training fee
                  </th>
                </tr>
              </thead>
              <tbody>
                {courseFees.map((row, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: idx < courseFees.length - 1 ? '1px solid #e2e8f0' : 'none',
                      background: idx % 2 === 1 ? '#f8fafc' : '#ffffff',
                    }}
                  >
                    <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a' }}>
                      {row.cert}
                    </td>
                    <td style={{ padding: '16px 20px', color: '#334155' }}>
                      {row.who}
                    </td>
                    <td style={{ padding: '16px 20px', color: '#0e8796', fontWeight: 600 }}>
                      {row.duration}
                    </td>
                    <td style={{ padding: '16px 20px', color: '#0b3a66', fontWeight: 700 }}>
                      {row.fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="cbe-center-note reveal" style={{ marginTop: '20px' }}>
            Certification exam fees and study materials are charged separately.{' '}
            <a
              href="https://www.thoughtflows.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#0e8796', fontWeight: 600 }}
            >
              See all 90+ courses
            </a>
            .
          </p>
        </div>
      </section>

      {/* ================= HOW OUR ONLINE CLASSES WORK ================= */}
      <section className="cbe-section cbe-tint" id="how-it-works">
        <div className="cbe-wrap">
          <div className="cbe-split">
            <div className="cbe-copy reveal">
              <span className="cbe-eyebrow">Interactive Learning</span>
              <h2 className="cbe-h2">How Our Online Medical Coding Classes Work</h2>
              <p>
                Students in Bangalore are able to attend live medical coding classes from their home using a laptop or computer with an Internet connection. Instructors lead the classes to explain various coding topics and do examples to illustrate the concepts.
              </p>
              <ul className="cbe-checklist">
                {howItWorksPoints.map((pt, idx) => (
                  <li key={idx}>
                    <span className="cbe-check">
                      <Icon name="check" />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="cbe-media reveal">
              <img
                src={landmarksImg}
                alt="Bangalore landmarks and live online medical coding technology"
              />
              <div className="cbe-media-tag">
                <span>💻</span>
                <div>
                  <small>Live Interactive Format</small>
                  <strong>Learn From Home Across Bengaluru</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BATCH TIMINGS ================= */}
      <section className="cbe-section" id="batches">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Flexible Schedules"
            title="Batch Timings for Online Medical Coding Training"
            desc="We have medical coding classes offered in the morning, evening and on weekends, so students can attend around their college or work schedules."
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
          <p className="cbe-center-note reveal">
            Share your availability and our team will help you choose the right batch.
          </p>
        </div>
      </section>

      {/* ================= WHAT YOU WILL LEARN ================= */}
      <section className="cbe-section cbe-tint" id="curriculum">
        <div className="cbe-wrap">
          <div className="cbe-split">
            <div className="cbe-media reveal">
              <img
                src={curriculumImg}
                alt="ICD-10-CM, CPT and HCPCS Level II medical coding study materials"
              />
              <div className="cbe-media-tag">
                <span>📘</span>
                <div>
                  <small>Practical Syllabus</small>
                  <strong>ICD-10-CM · CPT · HCPCS Level II</strong>
                </div>
              </div>
            </div>
            <div className="cbe-copy reveal">
              <span className="cbe-eyebrow">Curriculum</span>
              <h2 className="cbe-h2">What You Will Learn in Our Medical Coding Training in Bangalore</h2>
              <ul className="cbe-checklist">
                {learningPoints.map((pt, idx) => (
                  <li key={idx}>
                    <span className="cbe-check">
                      <Icon name="check" />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHO CAN JOIN ================= */}
      <section className="cbe-section" id="eligibility">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Eligibility"
            title="Who Can Join Our Online Medical Coding Training?"
            desc="We have programs suitable for people with various levels of education and from many different professions. Each certification has its own prerequisites."
          />
          <div className="cbe-why-grid">
            {eligibilityPoints.map((pt, idx) => (
              <div className="cbe-why reveal" key={idx}>
                <div className="cbe-why-top">
                  <span className="cbe-why-ico">🎓</span>
                  <span className="cbe-why-num">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <p>{pt}</p>
              </div>
            ))}
          </div>
          <div className="cbe-note cbe-note-info reveal" style={{ marginTop: '28px' }}>
            <span className="cbe-note-ico">💬</span>
            <p>
              Not sure about your eligibility?{' '}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#0e8796', fontWeight: 700 }}
              >
                Chat with us on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE THOUGHTFLOWS ================= */}
      <section className="cbe-section cbe-dark">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="AAPC Licensed Education Provider"
            title="Why Choose ThoughtFlows Medical Coding Academy?"
            desc="When evaluating medical coding schools, consider the instructors' experience, course materials and assistance they offer students with their job search. Some of what ThoughtFlows Academy provides is:"
          />

          <div className="cbe-why-grid">
            <div className="cbe-why reveal" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(126,227,236,0.22)' }}>
              <div className="cbe-why-top">
                <span className="cbe-why-ico">📅</span>
                <span className="cbe-why-num">01</span>
              </div>
              <h3 style={{ color: '#ffffff' }}>Training since 2016</h3>
              <p style={{ color: '#cbd5e1' }}>Experience in medical coding education and training.</p>
            </div>

            <div className="cbe-why reveal" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(126,227,236,0.22)' }}>
              <div className="cbe-why-top">
                <span className="cbe-why-ico">🏅</span>
                <span className="cbe-why-num">02</span>
              </div>
              <h3 style={{ color: '#ffffff' }}>AAPC recognition</h3>
              <p style={{ color: '#cbd5e1' }}>
                Listed as a{' '}
                <a
                  href="https://www.aapc.com/education/global/medical-billing-and-coding-training-in-india"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#7ee3ec', fontWeight: 600 }}
                >
                  Licensed Education Provider
                </a>
                .
              </p>
            </div>

            <div className="cbe-why reveal" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(126,227,236,0.22)' }}>
              <div className="cbe-why-top">
                <span className="cbe-why-ico">👩‍🏫</span>
                <span className="cbe-why-num">03</span>
              </div>
              <h3 style={{ color: '#ffffff' }}>Live interactive classes</h3>
              <p style={{ color: '#cbd5e1' }}>
                Instructors teach live classes using various exercises to explain and reinforce coding concepts. Students also participate in sample tests and have the opportunity to get answers to their questions.
              </p>
            </div>

            <div className="cbe-why reveal" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(126,227,236,0.22)' }}>
              <div className="cbe-why-top">
                <span className="cbe-why-ico">💼</span>
                <span className="cbe-why-num">04</span>
              </div>
              <h3 style={{ color: '#ffffff' }}>Placement &amp; interview support</h3>
              <p style={{ color: '#cbd5e1' }}>
                Assistance with creating and updating your resume, as well as preparing for job interviews, is also provided.
              </p>
            </div>

            <div className="cbe-why reveal" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(126,227,236,0.22)' }}>
              <div className="cbe-why-top">
                <span className="cbe-why-ico">💳</span>
                <span className="cbe-why-num">05</span>
              </div>
              <h3 style={{ color: '#ffffff' }}>Flexible batches &amp; EMI</h3>
              <p style={{ color: '#cbd5e1' }}>
                Classes are offered at various times of the day and on weekends. Payment may be made in installments.
              </p>
            </div>

            <div className="cbe-why reveal" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(126,227,236,0.22)' }}>
              <div className="cbe-why-top">
                <span className="cbe-why-ico">🎯</span>
                <span className="cbe-why-num">06</span>
              </div>
              <h3 style={{ color: '#ffffff' }}>Free demo class</h3>
              <p style={{ color: '#cbd5e1' }}>
                Come to a free demo class to see first-hand our method of teaching.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="cbe-btn cbe-btn-white"
            >
              Speak to a Counsellor <Icon name="arrow" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= YOUR ONLINE MEDICAL CODING JOURNEY ================= */}
      <section className="cbe-section cbe-tint">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Step-by-Step"
            title="Your Online Medical Coding Journey"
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

      {/* ================= CAREER OPPORTUNITIES ================= */}
      <section className="cbe-section" id="careers">
        <div className="cbe-wrap">
          <div className="cbe-split">
            <div className="cbe-copy reveal">
              <span className="cbe-eyebrow">Careers &amp; Roles</span>
              <h2 className="cbe-h2">Career Opportunities After Medical Coding Training in Bangalore</h2>
              <p>
                With the appropriate training and credentials you can pursue a variety of jobs in medical coding, auditing and billing. The job you are qualified for will depend on the certification you obtain, your education and work experience.
              </p>

              <div
                style={{
                  overflowX: 'auto',
                  background: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid #e2e8f0',
                  marginTop: '18px',
                  marginBottom: '18px',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: '#0b3a66', color: '#ffffff' }}>
                      <th style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 700 }}>
                        Programme
                      </th>
                      <th style={{ padding: '12px 16px', fontSize: '14px', fontWeight: 700 }}>
                        Related roles
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {careerRoles.map((r, idx) => (
                      <tr
                        key={idx}
                        style={{
                          borderBottom: idx < careerRoles.length - 1 ? '1px solid #e2e8f0' : 'none',
                          background: idx % 2 === 1 ? '#f8fafc' : '#ffffff',
                        }}
                      >
                        <td style={{ padding: '12px 16px', fontWeight: 700, color: '#0e8796' }}>
                          {r.programme}
                        </td>
                        <td style={{ padding: '12px 16px', color: '#334155' }}>
                          {r.role}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                <a
                  href="https://www.thoughtflows.in/blog/medical-coding-companies-in-bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#0e8796', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  See which companies hire medical coders in Bangalore <ExternalLink size={15} />
                </a>
              </p>
            </div>
            <div className="cbe-media reveal">
              <img
                src={careerImg}
                alt="Medical coding and healthcare RCM careers in Bangalore"
              />
              <div className="cbe-media-tag">
                <span>🏢</span>
                <div>
                  <small>Bengaluru Healthcare &amp; RCM</small>
                  <strong>Coding, Auditing &amp; Medical Billing Roles</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STUDENT REVIEWS ================= */}
      <section className="cbe-section cbe-tint" id="reviews">
        <div className="cbe-wrap">
          <SectionHead
            center
            eyebrow="Google Reviews"
            title="What Students Say About Our Online Medical Coding Classes"
            desc="Hear from students about their learning experience, trainer support and practical sessions at ThoughtFlows Academy."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '22px',
            }}
          >
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                className="cbe-why reveal"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '26px' }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '4px', color: '#f59e0b', marginBottom: '12px' }}>
                    {[...Array(5)].map((_, sIdx) => (
                      <Star key={sIdx} size={16} fill="#f59e0b" />
                    ))}
                  </div>
                  <p style={{ color: '#334155', fontSize: '14.5px', lineHeight: 1.7 }}>
                    {rev.quote}
                  </p>
                </div>
                <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #e2e8f0' }}>
                  <a
                    href={rev.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#0b3a66',
                      fontWeight: 700,
                      fontSize: '14px',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    {rev.author} <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <a
              href="https://g.page/r/CYIFLvCCSZmtEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="cbe-btn cbe-btn-outline"
              style={{ color: '#0b3a66', borderColor: '#0b3a66' }}
            >
              Read all reviews on Google <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= FAQS & CLOSING CTA ================= */}
      <section className="cbe-section" id="faqs">
        <div className="cbe-wrap cbe-faq-wrap">
          <SectionHead
            center
            eyebrow="FAQs"
            title="Medical Coding Course in Bangalore: Frequently Asked Questions"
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

          <div className="cbe-cta reveal">
            <div className="cbe-cta-glow" aria-hidden="true" />
            <div className="cbe-cta-text">
              <span className="cbe-eyebrow light">Get Started Today</span>
              <h3>Start Your Medical Coding Training in Bangalore with ThoughtFlows Academy</h3>
              <p>
                Ready to begin your medical coding journey? Explore our online training programmes, speak with our team and experience a free demo class before enrolling.
              </p>
              <div className="cbe-cta-numbers" style={{ marginTop: '14px' }}>
                WhatsApp:{' '}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#7ee3ec', textDecoration: 'none' }}
                >
                  +91 93845 76852
                </a>
              </div>
            </div>
            <div className="cbe-cta-actions">
              <button onClick={() => setIsOpen(true)} className="cbe-btn cbe-btn-white">
                Book Your Free Demo Class <Icon name="arrow" />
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

export default BangaloreLanding;
