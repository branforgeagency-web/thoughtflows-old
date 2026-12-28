import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Building2,
  BookOpen,
  Globe,
  Megaphone,
  MapPin,
  GraduationCap,
  Users,
  Laptop,
  Briefcase,
  ShieldCheck,
  TrendingUp,
  HelpCircle,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import FranchiseEnquiryModal from "./FranchiseEnquiryModal";
import heroSupportImg from "../images/franchise/franchise-hero-support.jpg";
import editorialMainImg from "../images/franchise/franchise-editorial-main.jpg";
import editorialAcademyImg from "../images/franchise/franchise-editorial-academy.jpg";
import digitalPresenceImg from "../images/franchise/franchise-digital-presence.jpg";
import trainerTeamImg from "../images/franchise/franchise-trainer-team.jpg";
import hrTaImg from "../images/franchise/franchise-hr-ta.jpg";
import bringToCityImg from "../images/franchise/franchise-bring-to-city.jpg";
import "../Courses/RCM.css";
import "./FranchiseHero.css";

const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://thoughtflows.in/#organization",
      name: "ThoughtFlows Medical Coding Academy",
      url: "https://thoughtflows.in",
      telephone: "+91 93845 76852",
      email: "info@thoughtflows.in",
    },
    {
      "@type": "WebPage",
      "@id": "https://thoughtflows.in/franchise#webpage",
      url: "https://thoughtflows.in/franchise",
      name: "ThoughtFlows Medical Coding Franchise Opportunities | FOFO & FOCO Models",
      description:
        "Explore ThoughtFlows Medical Coding Academy franchise opportunities across Tier 1, Tier 2 and Tier 3 cities in India. Backed by 15 branches, 120+ courses, 35,000+ CPC successes and 30,000+ placements.",
      isPartOf: { "@id": "https://thoughtflows.in/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://thoughtflows.in/" },
        { "@type": "ListItem", position: 2, name: "Franchise", item: "https://thoughtflows.in/franchise" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How Are Training and Marketing Costs Managed?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The allocation of expenses depends on the selected franchise model, services included and commercial agreement. This may involve paid advertising budgets, outdoor promotional campaigns, trainer salaries, training resources, infrastructure and operational expenses. ThoughtFlows discusses these responsibilities with prospective franchise partners during the evaluation process so that both parties understand their financial commitments before proceeding.",
          },
        },
        {
          "@type": "Question",
          name: "What Happens If Your Academy Faces Business Challenges?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A performance review can examine local market demand, competition, digital marketing performance, lead quality, website visibility, enquiry follow-ups, admission conversion, course demand and trainer availability. Based on the findings and agreed support arrangements, an improvement plan can be discussed between the franchise partner and ThoughtFlows.",
          },
        },
        {
          "@type": "Question",
          name: "How Long Does Franchise Approval Take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The approval timeline depends on factors such as location evaluation, business verification, infrastructure readiness, documentation and agreement finalisation. The expected timeline can be discussed with the ThoughtFlows franchise team once the initial enquiry and location details have been reviewed.",
          },
        },
      ],
    },
  ],
};

const portfolioBenefits = [
  "Offer multiple learning pathways to students.",
  "Cater to different educational and professional backgrounds.",
  "Introduce specialised training programmes.",
  "Expand course offerings based on local market demand.",
  "Build opportunities for continued student engagement.",
];

const marketingChannels = [
  {
    title: "Search and Performance Marketing",
    icon: Globe,
    items: [
      "Google Search Ads and Display Ads.",
      "Search Engine Optimisation (SEO).",
      "Local SEO and Google Business Profile.",
      "YouTube advertising.",
      "Search-based lead generation campaigns.",
    ],
  },
  {
    title: "Social Media Marketing",
    icon: Megaphone,
    items: [
      "Instagram marketing, Reels and Stories.",
      "Facebook advertising and promotions.",
      "LinkedIn marketing and professional branding.",
      "YouTube videos and promotional campaigns.",
      "WhatsApp Business communication and engagement.",
    ],
  },
  {
    title: "Content and Creative Marketing",
    icon: BookOpen,
    items: [
      "Social media creatives and promotional posters.",
      "Educational videos and short-form content.",
      "Course awareness campaigns.",
      "Student success stories and testimonials.",
      "Promotional videos and campaign creatives.",
    ],
  },
];

const outdoorActivities = [
  "Outdoor hoardings and billboards.",
  "Flex banners and promotional displays.",
  "Building branding and signage.",
  "Posters and local promotional materials.",
  "Educational exhibitions and career events.",
  "College seminars and awareness programmes.",
  "Local community promotions.",
];

const academicSupportItems = [
  "Structured medical coding training modules.",
  "CPC examination preparation resources.",
  "Specialised coding programme frameworks.",
  "Academic guidance and trainer coordination.",
  "Learning materials and digital resources.",
  "Training quality and academic process support.",
];

const investmentIncludes = [
  "Brand identity and franchise branding guidelines.",
  "Website development and digital presence.",
  "SEO and Google Business Profile support.",
  "Digital marketing strategy and campaign coordination.",
  "Social media content and promotional creatives.",
  "Outdoor advertising and local brand promotion guidance.",
  "Access to eligible academic programmes and training resources.",
  "Trainer recruitment and academic coordination support.",
  "Talent Acquisition and HR process support.",
  "Technology and operational guidance.",
];

const partnerRequirements = [
  {
    title: "Business Knowledge",
    desc: "A basic understanding of business management, operations, financial planning and decision-making.",
  },
  {
    title: "Entrepreneurial Mindset",
    desc: "The ability to identify business opportunities, take initiative and work towards long-term business growth.",
  },
  {
    title: "Financial Readiness",
    desc: "Sufficient financial capacity to establish, operate and sustain the academy.",
  },
  {
    title: "Market Understanding",
    desc: "Knowledge of the proposed city's education market, local competition and potential student audience.",
  },
  {
    title: "Business Commitment",
    desc: "A genuine interest in establishing and developing an educational institution.",
  },
  {
    title: "Management Capabilities",
    desc: "The ability to coordinate with academic, marketing, HR and operational teams.",
  },
  {
    title: "Brand Commitment",
    desc: "Willingness to maintain ThoughtFlows' brand standards, academic processes and franchise guidelines.",
  },
];

const franchiseSteps = [
  {
    title: "Franchise Enquiry",
    desc: "Submit your interest in starting a ThoughtFlows Medical Coding Academy. Share your contact information, preferred city and basic business details.",
  },
  {
    title: "Initial Discussion",
    desc: "Our team discusses the franchise opportunity, available business models, support structure and your expectations.",
  },
  {
    title: "Business and Location Evaluation",
    desc: "The proposed location, local education market, infrastructure availability and business readiness are evaluated.",
  },
  {
    title: "Franchise Model and Investment Discussion",
    desc: "Explore the FOFO and FOCO models, understand investment requirements, responsibilities, cost allocation and commercial terms.",
  },
  {
    title: "Agreement and Approval",
    desc: "Once both parties agree on the proposed arrangement, the required documentation, due diligence and franchise agreement process are completed.",
  },
  {
    title: "Academy Setup and Launch Preparation",
    desc: "The next stage involves branding, infrastructure preparation, website and digital presence, trainer and HR coordination, academic preparation and marketing planning.",
  },
  {
    title: "Academy Launch and Ongoing Support",
    desc: "After launch, the academy operates according to the selected franchise model, with the agreed academic, marketing, technology and operational support.",
  },
];

const SectionImage = ({ src, alt }) => (
  <div className="mt-8 rounded-2xl overflow-hidden shadow-xl border border-[#097D8A]/15 bg-white">
    <img src={src} alt={alt} className="w-full h-auto block object-cover" loading="lazy" />
  </div>
);

const Franchise = () => {
  const [franchiseModalOpen, setFranchiseModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="rcm-page rcx">
      <Helmet>
        <title>ThoughtFlows Medical Coding Franchise Opportunities | FOFO &amp; FOCO</title>
        <meta
          name="description"
          content="Explore ThoughtFlows Medical Coding Academy franchise opportunities across India. Backed by 15 branches, 120+ courses, 35,000+ CPC successes and 30,000+ placements."
        />
        <link rel="canonical" href="https://thoughtflows.in/franchise" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Your City, Your Academy, Our Support: ThoughtFlows Medical Coding Franchise" />
        <meta
          property="og:description"
          content="Start a ThoughtFlows Medical Coding Academy in your city with FOFO and FOCO franchise models, 120+ courses, digital marketing, trainer, HR and tech support."
        />
        <meta property="og:url" content="https://thoughtflows.in/franchise" />
        <meta property="og:image" content={heroSupportImg} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      {/* ============ 1. HERO BANNER (Light Editorial) ============ */}
      <section className="franchise-ed-hero" aria-label="ThoughtFlows Franchise Opportunities">
        <div className="franchise-ed-glow franchise-ed-glow--tr" aria-hidden="true" />
        <div className="franchise-ed-glow franchise-ed-glow--bl" aria-hidden="true" />

        <div className="franchise-ed-inner">
          <div className="franchise-ed-top">
            <div className="franchise-ed-pill">
              ThoughtFlows Franchise Ecosystem · FOFO &amp; FOCO Models
            </div>

            <h1 className="franchise-ed-h1">
              Your City, <em>Your Academy, Our Support:</em> Explore ThoughtFlows Medical Coding Franchise Opportunities
            </h1>
          </div>

          <div className="franchise-ed-grid">
            <div className="franchise-ed-copy-col">
              <p className="franchise-ed-lead">
                What if you could turn your dream of owning an academy into reality with an established education brand supporting you at every step?
              </p>
              <p className="franchise-ed-body">
                With ThoughtFlows Medical Coding Academy, you can explore franchise opportunities across India and build your own academy backed by an established network of 15 branches, a portfolio of 120+ courses, 35,000+ students who have cleared the CPC examination and 30,000+ students placed in reputed companies.
              </p>

              <div className="franchise-ed-actions">
                <button
                  type="button"
                  onClick={() => setFranchiseModalOpen(true)}
                  className="franchise-ed-btn-primary"
                >
                  Enquire About Franchise
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href="https://wa.me/919384576852"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="franchise-ed-btn-whatsapp"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  WhatsApp: +91 93845 76852
                </a>
              </div>

              <div className="franchise-ed-metrics">
                <div className="franchise-ed-metric">
                  <span className="franchise-ed-metric-val">15+</span>
                  <span className="franchise-ed-metric-lbl">Branches</span>
                </div>
                <div className="franchise-ed-metric">
                  <span className="franchise-ed-metric-val">120+</span>
                  <span className="franchise-ed-metric-lbl">Courses</span>
                </div>
                <div className="franchise-ed-metric">
                  <span className="franchise-ed-metric-val">35,000+</span>
                  <span className="franchise-ed-metric-lbl">CPC Cleared</span>
                </div>
                <div className="franchise-ed-metric">
                  <span className="franchise-ed-metric-val">30,000+</span>
                  <span className="franchise-ed-metric-lbl">Placed</span>
                </div>
              </div>
            </div>

            <div className="franchise-ed-media-col">
              <figure className="franchise-ed-photo-main">
                <img
                  src={editorialMainImg}
                  alt="ThoughtFlows Medical Coding Academy Franchise Partner Entrance"
                />
              </figure>

              <div className="franchise-ed-side-stack">
                <figure className="franchise-ed-photo-small">
                  <img
                    src={editorialAcademyImg}
                    alt="ThoughtFlows Medical Coding Academy Classroom Mentorship"
                    loading="lazy"
                  />
                </figure>
                <div className="franchise-ed-caption-card">
                  <div className="franchise-ed-caption-kicker">Tier 1, 2 &amp; 3 Cities</div>
                  <p className="franchise-ed-caption-text">
                    Turnkey brand, digital marketing, academic, HR &amp; technology support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav className="franchise-ed-subnav" aria-label="Franchise page sections">
        <div className="franchise-ed-subnav-inner">
          <a href="#why-partner" className="franchise-ed-subnav-item">
            <span className="franchise-ed-subnav-idx">01</span>
            <span className="franchise-ed-subnav-lbl">Why Partner</span>
          </a>
          <a href="#established-brand" className="franchise-ed-subnav-item">
            <span className="franchise-ed-subnav-idx">02</span>
            <span className="franchise-ed-subnav-lbl">Established Brand</span>
          </a>
          <a href="#marketing-support" className="franchise-ed-subnav-item">
            <span className="franchise-ed-subnav-idx">03</span>
            <span className="franchise-ed-subnav-lbl">Marketing &amp; Growth</span>
          </a>
          <a href="#franchise-models" className="franchise-ed-subnav-item">
            <span className="franchise-ed-subnav-idx">04</span>
            <span className="franchise-ed-subnav-lbl">FOFO &amp; FOCO</span>
          </a>
          <a href="#how-to-apply" className="franchise-ed-subnav-item">
            <span className="franchise-ed-subnav-idx">05</span>
            <span className="franchise-ed-subnav-lbl">7-Step Process</span>
          </a>
        </div>
      </nav>

      {/* ============ 2. INTRO + HERO SUPPORT IMAGE BELOW PARA ============ */}
      <section id="why-partner" className="rcx-section rcx-wrap">
        <div className="max-w-4xl mx-auto">
          <span className="rcx-kicker">Why Partner With Us</span>
          <h2 className="rcx-h2 mb-5">
            Have you ever dreamed of owning an educational institution but wondered how much it takes to establish a brand, build a training team, attract students and manage an entire academy?
          </h2>
          <div className="space-y-4 text-base text-[#334155] leading-relaxed">
            <p>
              Starting an education business is not just about setting up classrooms and offering courses. It requires a trusted brand, structured academic programmes, experienced trainers, digital visibility, marketing expertise, recruitment support and reliable operational systems.
            </p>
            <p>
              Through our FOFO and FOCO franchise models, we invite entrepreneurs, existing educational institution owners, business owners, investors and eligible ThoughtFlows alumni to explore opportunities across Tier 1, Tier 2 and Tier 3 cities.
            </p>
            <p>
              But what makes a ThoughtFlows franchise different from starting an academy independently? It is not just the brand name. It is the complete business ecosystem and expertise that comes with the partnership.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 3. MORE THAN A FRANCHISE + 120+ COURSES ============ */}
      <section id="established-brand" className="rcx-section rcx-band-ice">
        <div className="rcx-wrap space-y-12">
          <div className="max-w-4xl mx-auto">
            <span className="rcx-kicker">Established Brand</span>
            <h2 className="rcx-h2 mb-5">More Than a Franchise: An Established Brand Behind Your Business</h2>
            <div className="space-y-4 text-base text-[#334155] leading-relaxed">
              <p>
                Building a brand from scratch takes time, resources and consistent effort. You need to establish credibility, develop academic programmes, create awareness and earn the trust of students.
              </p>
              <p>
                With ThoughtFlows, you have the opportunity to enter the professional education industry under an established medical coding academy brand.
              </p>
              <p>
                Our network of 15 branches across India reflects our experience in delivering medical coding education and supporting students in their professional journeys.
              </p>
              <p>
                The ThoughtFlows franchise ecosystem brings together branding, technology, academics, digital marketing, recruitment, HR and operational expertise.
              </p>
              <p>
                Instead of independently building every department and process, you get the opportunity to leverage an established support system while developing your own academy in your city.
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-[#097D8A]/15">
            <span className="rcx-kicker">Course Portfolio</span>
            <h2 className="rcx-h2 mb-5">120+ Courses: More Learning Opportunities Under One Brand</h2>
            <div className="space-y-4 text-base text-[#334155] leading-relaxed mb-6">
              <p>Why limit your academy to just a few training programmes when students have different learning goals and career aspirations?</p>
              <p>One of the key advantages of partnering with ThoughtFlows is access to a diverse portfolio of 120+ courses.</p>
              <p>Our training ecosystem includes medical coding certification preparation, specialised coding programmes and other professional learning opportunities.</p>
              <p>Students can explore programmes across areas such as CPC, CIC, COC, CPMA, E/M, Emergency Department coding, Radiology, Anesthesia, HCC and several other specialised domains.</p>
              <p className="font-semibold text-[#062447]">A wider course portfolio gives franchise partners the opportunity to:</p>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#0f172a] list-none p-0 mb-6">
              {portfolioBenefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#097D8A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-base font-bold text-[#097D8A] m-0">
              120+ Courses. More Learning Choices. More Opportunities to Grow Your Academy.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 4. DIGITAL PRESENCE + IMAGE BELOW ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="max-w-4xl mx-auto">
          <span className="rcx-kicker">Digital Foundation</span>
          <h2 className="rcx-h2 mb-5">Your Academy Needs a Digital Presence. We Help Build It.</h2>
          <div className="space-y-4 text-base text-[#334155] leading-relaxed">
            <p>
              Today, a student&apos;s journey often begins with a Google search or social media discovery. Before visiting an academy, prospective students want to understand the courses, training facilities, credibility and career opportunities.
            </p>
            <p>That is why digital presence is an important part of the ThoughtFlows franchise ecosystem.</p>
            <p>
              Our support includes professional website development, dedicated branch landing pages, course information, enquiry forms, search engine optimisation, Google Business Profile optimisation, website content and digital enquiry generation.
            </p>
            <p>
              From helping students discover your academy through search engines to presenting your courses and collecting enquiries, we aim to provide a structured digital foundation for your business.
            </p>
            <p className="font-semibold text-[#062447]">
              Your academy gets more than a name on the internet. It gets a digital presence designed to help prospective students discover and connect with your institution.
            </p>
          </div>

          <SectionImage
            src={digitalPresenceImg}
            alt="Your Academy Needs a Digital Presence. We Help Build It."
          />
        </div>
      </section>

      {/* ============ 5. COMPLETE DIGITAL MARKETING & OUTDOOR SUPPORT ============ */}
      <section id="marketing-support" className="rcx-section rcx-band-cream">
        <div className="rcx-wrap space-y-12">
          <div className="max-w-4xl mx-auto">
            <span className="rcx-kicker">Lead Generation &amp; Branding</span>
            <h2 className="rcx-h2 mb-5">From Google to Instagram: Complete Digital Marketing Support</h2>
            <div className="space-y-3 text-base text-[#334155] leading-relaxed mb-8">
              <p>Having a good academy is important, but reaching the right audience is equally essential.</p>
              <p>ThoughtFlows brings digital marketing expertise to support franchise-level visibility, brand awareness and student acquisition.</p>
              <p>Our digital marketing ecosystem covers multiple platforms and channels.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {marketingChannels.map((ch, idx) => {
                const Icon = ch.icon;
                return (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-[#097D8A]/15">
                    <span className="rcx-squircle mb-3 inline-flex"><Icon /></span>
                    <h3 className="rcx-h3 mb-3">{ch.title}</h3>
                    <ul className="space-y-2 text-sm text-[#334155] list-none p-0 m-0">
                      {ch.items.map((pt, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#097D8A] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <p className="text-base text-[#334155]">
              Our objective is to help franchise partners establish local visibility, connect with prospective students and generate relevant enquiries through suitable digital marketing strategies.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-[#097D8A]/15">
            <span className="rcx-kicker">Offline &amp; Local Visibility</span>
            <h2 className="rcx-h2 mb-5">Beyond Digital: Take Your Brand to the Streets</h2>
            <div className="space-y-3 text-base text-[#334155] leading-relaxed mb-5">
              <p>A successful local marketing strategy should not depend entirely on online advertising.</p>
              <p>Students and parents also discover educational institutions through outdoor promotions, local events and community visibility.</p>
              <p>ThoughtFlows supports outdoor and offline promotional activities to strengthen your academy&apos;s presence within your city.</p>
              <p className="font-semibold text-[#062447]">This can include:</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base text-[#0f172a] list-none p-0 mb-6">
              {outdoorActivities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#097D8A] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-3 text-base text-[#334155]">
              <p>By combining digital marketing with outdoor branding, your academy can create visibility across multiple touchpoints.</p>
              <p>Whether someone discovers your academy through Google, Instagram, YouTube or a local billboard, consistent branding helps build recognition and familiarity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 6. TRAINER TEAM + IMAGE BELOW ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="max-w-4xl mx-auto">
          <span className="rcx-kicker">Academic Support</span>
          <h2 className="rcx-h2 mb-5">A Dedicated Trainer Team to Support Academic Excellence</h2>
          <div className="space-y-4 text-base text-[#334155] leading-relaxed mb-5">
            <p>At the heart of every successful academy is its training quality.</p>
            <p>Developing a strong academic team and maintaining consistency across courses can be challenging, particularly when establishing a new institution.</p>
            <p>ThoughtFlows has a dedicated trainer team and structured academic resources to support its training ecosystem.</p>
            <p className="font-semibold text-[#062447]">Our academic support includes:</p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base text-[#0f172a] list-none p-0 mb-6">
            {academicSupportItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <GraduationCap className="w-5 h-5 text-[#097D8A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-base text-[#334155]">
            With access to a broad course portfolio and established training frameworks, franchise partners can focus on creating an organised learning environment and delivering a valuable student experience.
          </p>

          <SectionImage
            src={trainerTeamImg}
            alt="A Dedicated Trainer Team to Support Academic Excellence"
          />
        </div>
      </section>

      {/* ============ 7. TALENT ACQUISITION & HR + IMAGE BELOW ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="max-w-4xl mx-auto">
            <span className="rcx-kicker">People &amp; Hiring</span>
            <h2 className="rcx-h2 mb-5">Dedicated Talent Acquisition and HR Teams: The People Behind Your Academy</h2>
            <div className="space-y-4 text-base text-[#334155] leading-relaxed">
              <p>An academy is only as strong as the people who run it.</p>
              <p>Recruiting qualified trainers, identifying suitable employees, managing onboarding and maintaining employee processes require dedicated attention.</p>
              <p>ThoughtFlows brings dedicated Talent Acquisition and HR teams to support its wider business ecosystem.</p>
              <p>Our Talent Acquisition team supports recruitment activities, candidate sourcing, screening and hiring coordination for relevant roles.</p>
              <p>Our HR team supports employee management processes, onboarding coordination, documentation, HR policies and administrative guidance.</p>
              <p>
                This gives franchise partners access to an established people-management support ecosystem instead of having to develop every recruitment and HR process independently.
              </p>
            </div>

            <SectionImage
              src={hrTaImg}
              alt="Dedicated Talent Acquisition and HR Teams — The People Behind Your Academy"
            />
          </div>
        </div>
      </section>

      {/* ============ 8. TECHNOLOGY & OPERATIONAL SUPPORT ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="max-w-4xl mx-auto">
          <span className="rcx-kicker">Systems &amp; Operations</span>
          <h2 className="rcx-h2 mb-5">Technology and Operational Support to Make Academy Management Easier</h2>
          <div className="space-y-4 text-base text-[#334155] leading-relaxed">
            <p>
              Running an academy involves several activities beyond teaching. Managing student enquiries, admissions, attendance, trainer coordination, learning resources and daily administration requires organised systems.
            </p>
            <p>ThoughtFlows brings technology-driven solutions and operational expertise to support the academy ecosystem.</p>
            <p>
              Our technology and operational support can include student management systems, digital learning platforms, trainer dashboards, enquiry and admission workflows, attendance tracking and operational reporting.
            </p>
            <p>
              These systems help create a more structured approach to academy management and support a consistent learning experience.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 9. FOFO OR FOCO MODELS + INVESTMENT & CHALLENGES ============ */}
      <section id="franchise-models" className="rcx-section rcx-band-cream">
        <div className="rcx-wrap space-y-12">
          <div className="max-w-4xl mx-auto">
            <span className="rcx-kicker">Operating Models</span>
            <h2 className="rcx-h2 mb-5">FOFO or FOCO: Choose the Franchise Model That Fits Your Vision</h2>
            <div className="space-y-3 text-base text-[#334155] leading-relaxed mb-8">
              <p>Every entrepreneur has a different business approach. Some prefer to manage their academy independently, while others prefer company-managed operations.</p>
              <p>ThoughtFlows offers two franchise models to explore.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border-t-4 border-[#097D8A]">
                <span className="rcx-mono text-xs uppercase tracking-wider text-[#097D8A] font-semibold">Model 01</span>
                <h3 className="rcx-h3 mt-1 mb-3">FOFO – Franchise Owned, Franchise Operated</h3>
                <p className="text-sm sm:text-base text-[#334155] mb-3">
                  Under the FOFO model, you own and operate your academy. You manage the local infrastructure, staffing and day-to-day business activities while leveraging the ThoughtFlows brand and the agreed franchise support.
                </p>
                <p className="text-sm sm:text-base text-[#334155] m-0">
                  This model is suitable for entrepreneurs who want direct involvement in managing and growing their education business.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border-t-4 border-[#f59e0b]">
                <span className="rcx-mono text-xs uppercase tracking-wider text-[#d97706] font-semibold">Model 02</span>
                <h3 className="rcx-h3 mt-1 mb-3">FOCO – Franchise Owned, Company Operated</h3>
                <p className="text-sm sm:text-base text-[#334155] mb-3">
                  Under the FOCO model, you own the academy infrastructure and investment, while ThoughtFlows takes responsibility for operating the academy according to the agreed franchise arrangement.
                </p>
                <p className="text-sm sm:text-base text-[#334155] m-0">
                  This model is suitable for partners who want to participate in the education business while having the company manage its operations.
                </p>
              </div>
            </div>
            <p className="text-base text-[#334155]">
              Both models provide different approaches to ownership and management, allowing you to explore the arrangement that best aligns with your business goals.
            </p>
          </div>

          {/* Investment & Support Included */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-[#097D8A]/15">
            <span className="rcx-kicker">Franchise Scope</span>
            <h2 className="rcx-h2 mb-5">Understanding the Investment: What Does a ThoughtFlows Franchise Include?</h2>
            <p className="text-base text-[#334155] mb-3">
              Starting a medical coding academy is an important business decision. Every investor wants clarity about the investment, support structure, responsibilities and ongoing expenses.
            </p>
            <p className="text-base font-semibold text-[#062447] mb-4">
              Depending on the selected FOFO or FOCO model and the agreed franchise terms, the support ecosystem can cover:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base text-[#0f172a] list-none p-0">
              {investmentIncludes.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#097D8A] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Costs & Challenges */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#097D8A]/15">
              <h3 className="rcx-h3 mb-3">How Are Training and Marketing Costs Managed?</h3>
              <div className="space-y-3 text-sm sm:text-base text-[#334155]">
                <p>Marketing and academic delivery are important investments in running an academy. Their costs and responsibilities should be clearly understood before entering a franchise partnership.</p>
                <p>The allocation of expenses depends on the selected franchise model, services included and commercial agreement.</p>
                <p>This may involve paid advertising budgets, outdoor promotional campaigns, trainer salaries, training resources, infrastructure and operational expenses.</p>
                <p>ThoughtFlows discusses these responsibilities with prospective franchise partners during the evaluation process so that both parties understand their financial commitments before proceeding.</p>
                <p className="m-0">The objective is to establish a transparent partnership with clearly defined responsibilities.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#097D8A]/15">
              <h3 className="rcx-h3 mb-3">What Happens If Your Academy Faces Business Challenges?</h3>
              <div className="space-y-3 text-sm sm:text-base text-[#334155]">
                <p>Every new business takes time to establish its presence, build awareness and develop a consistent student enquiry pipeline.</p>
                <p>If a franchise branch experiences lower-than-expected enquiries, admissions or business performance, the first step is to understand the reasons behind the situation.</p>
                <p>A performance review can examine local market demand, competition, digital marketing performance, lead quality, website visibility, enquiry follow-ups, admission conversion, course demand and trainer availability.</p>
                <p>Based on the findings and agreed support arrangements, an improvement plan can be discussed between the franchise partner and ThoughtFlows.</p>
                <p className="m-0">The objective is to identify gaps, improve execution and strengthen the branch&apos;s performance. While business results cannot be guaranteed, structured reviews and appropriate support can help partners make informed decisions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 10. WHO CAN APPLY & ELIGIBILITY ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="max-w-4xl mx-auto space-y-10">
          <div>
            <span className="rcx-kicker">Partner Profiles</span>
            <h2 className="rcx-h2 mb-5">Who Can Apply for a ThoughtFlows Medical Coding Academy Franchise?</h2>
            <div className="space-y-4 text-base text-[#334155] leading-relaxed">
              <p>
                You do not necessarily need to be an experienced medical coder or come from a medical education background to explore a ThoughtFlows franchise opportunity. However, establishing and managing an educational institution requires more than financial investment. It requires business understanding, entrepreneurial thinking and the commitment to build a sustainable education business.
              </p>
              <p>
                ThoughtFlows welcomes business-minded individuals who have the vision, financial readiness and ability to establish and grow an educational institution under an established brand.
              </p>
              <p>
                We welcome enquiries from different categories of prospective franchise partners, including individual entrepreneurs, existing educational institution owners, business owners, investors and aspiring entrepreneurs.
              </p>
              <p>
                Individuals interested in starting their own education business can explore the opportunity, provided they have a basic understanding of business operations, financial planning and management responsibilities.
              </p>
              <p>
                Existing schools, colleges, coaching centres and training institute owners can consider expanding their educational offerings into medical coding and professional training.
              </p>
              <p>
                Business owners and investors with an understanding of business operations, financial planning and local market opportunities can also explore entering the professional education industry.
              </p>
              <p>
                ThoughtFlows students and alumni can also explore becoming franchise partners. Students who have successfully completed their medical coding programmes at ThoughtFlows, including CPC-certified professionals and experienced alumni, may already be familiar with our academic ecosystem, training approach and learning processes. Those interested in entrepreneurship can explore taking the ThoughtFlows brand to their hometown or preferred city and establishing their own medical coding academy.
              </p>
              <p>
                Similarly, working medical coders and healthcare industry professionals who want to transition into entrepreneurship can consider this opportunity. Their industry knowledge and familiarity with medical coding can be valuable when combined with business understanding, financial readiness and the ability to manage an educational institution.
              </p>
              <p>
                Regional business partners with strong knowledge of their local markets, established business networks and an interest in bringing structured medical coding education to their cities are also encouraged to enquire.
              </p>
            </div>
          </div>

          <div className="bg-[#f0fdfa] rounded-2xl p-6 sm:p-10 border border-[#097D8A]/20">
            <span className="rcx-kicker">Qualification Criteria</span>
            <h2 className="rcx-h2 mb-3">Basic Eligibility and Partner Requirements</h2>
            <p className="text-base text-[#334155] mb-6">
              To become a ThoughtFlows franchise partner, applicants should ideally demonstrate:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {partnerRequirements.map((req, idx) => (
                <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-[#097D8A]/10">
                  <h3 className="text-base font-bold text-[#062447] mb-1">{req.title}</h3>
                  <p className="text-sm text-[#334155] m-0">{req.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-sm sm:text-base text-[#334155] mb-3">
              Medical coding experience is not mandatory. However, business knowledge, entrepreneurial capability, investment readiness and a long-term commitment to the education industry are important considerations during franchise evaluation.
            </p>
            <p className="text-sm sm:text-base text-[#334155] m-0">
              Prospective partners are evaluated based on their business objectives, financial readiness, proposed location, infrastructure availability and overall suitability for the franchise partnership.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 11. HOW TO BECOME A FRANCHISE PARTNER + TIMELINE ============ */}
      <section id="how-to-apply" className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="max-w-4xl mx-auto">
            <span className="rcx-kicker">Onboarding Process</span>
            <h2 className="rcx-h2 mb-3">How to Become a ThoughtFlows Franchise Partner</h2>
            <p className="text-base text-[#334155] mb-2">
              Becoming a franchise partner involves understanding the business opportunity, evaluating the proposed location and selecting the right operating model.
            </p>
            <p className="text-base text-[#334155] mb-8">
              The process begins with an enquiry and progresses through the following stages.
            </p>

            <ol className="rcx-route mb-10">
              {franchiseSteps.map((step, i) => (
                <li key={i} className="rcx-route-stop">
                  <span className="rcx-route-pin"><span>{i + 1}</span></span>
                  <div className="rcx-route-card">
                    <h3 className="rcx-h3">{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#097D8A]/15">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-6 h-6 text-[#097D8A] shrink-0 mt-1" />
                <div>
                  <h3 className="rcx-h3 mb-2">How Long Does Franchise Approval Take?</h3>
                  <p className="text-sm sm:text-base text-[#334155] mb-2">
                    The approval timeline depends on factors such as location evaluation, business verification, infrastructure readiness, documentation and agreement finalisation.
                  </p>
                  <p className="text-sm sm:text-base text-[#334155] m-0">
                    The expected timeline can be discussed with the ThoughtFlows franchise team once the initial enquiry and location details have been reviewed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 12. BRING THOUGHTFLOWS TO YOUR CITY + IMAGE BELOW ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="max-w-4xl mx-auto">
          <span className="rcx-kicker">Pan-India Expansion</span>
          <h2 className="rcx-h2 mb-5">Bring ThoughtFlows to Your City: Opportunities Across India</h2>
          <div className="space-y-4 text-base text-[#334155] leading-relaxed">
            <p>Professional education should reach students wherever opportunities are growing.</p>
            <p>ThoughtFlows is exploring franchise opportunities across Tier 1, Tier 2 and Tier 3 cities in India.</p>
            <p>
              Metropolitan cities offer established education and business markets. Tier 2 cities present opportunities to reach growing student communities, while Tier 3 cities offer the potential to bring specialised professional training closer to aspiring learners.
            </p>
            <p>
              The right location is an important factor in establishing an academy. Student demand, local competition, accessibility, infrastructure and regional education markets all play a role in evaluating a proposed branch.
            </p>
            <p>
              Whether you are considering a metropolitan location or an emerging city, you can connect with the ThoughtFlows team to discuss the availability and suitability of a franchise opportunity in your preferred location.
            </p>
            <p className="font-semibold text-[#062447]">
              Your city could be the next destination for a ThoughtFlows Medical Coding Academy.
            </p>
          </div>

          <SectionImage
            src={bringToCityImg}
            alt="Bring ThoughtFlows to Your City — Opportunities Across India"
          />
        </div>
      </section>

      {/* ============ 13. CLOSING CTA ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-lg border border-[#097D8A]/20 text-center">
            <span className="rcx-kicker">Partner With ThoughtFlows</span>
            <h2 className="rcx-h2 mb-5">Your City. Your Academy. Our Support.</h2>
            <div className="space-y-4 text-base text-[#334155] leading-relaxed mb-8 text-left sm:text-center">
              <p>Starting an academy does not mean you have to build every department, process and resource independently.</p>
              <p>
                Think about everything required to establish an education business: a recognised brand, a professional website, digital marketing, outdoor promotions, structured training modules, qualified trainers, recruitment, HR, technology and operational systems.
              </p>
              <p>ThoughtFlows brings these elements together through its franchise ecosystem.</p>
              <p>
                With 15 branches across India, a portfolio of 120+ courses, 35,000+ CPC examination successes and 30,000+ student placements, we offer an opportunity to build your own academy with the backing of an established education network.
              </p>
              <p>
                Our vision goes beyond expanding the number of branches. It is about building a wider network of medical coding education institutions supported by a consistent academic and business ecosystem.
              </p>
              <h3 className="rcx-h3 pt-2 text-[#062447]">Ready to become a ThoughtFlows franchise partner?</h3>
              <p>
                Whether you are an entrepreneur, an existing institution owner, an investor or a ThoughtFlows alumnus aspiring to become a business owner, explore our FOFO and FOCO franchise opportunities.
              </p>
              <p>
                Discuss your preferred city and discover how our brand, marketing, academic, trainer, Talent Acquisition, HR and technology support can help you establish your own academy.
              </p>
              <p className="font-bold text-[#097D8A]">Your City. Your Academy. Our Support.</p>
              <p className="font-bold text-[#062447]">Become a ThoughtFlows Medical Coding Academy Franchise Partner Today.</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <button type="button" onClick={() => setFranchiseModalOpen(true)} className="rcx-btn rcx-btn-amber">
                Apply for Franchise <ArrowUpRight className="w-4 h-4" />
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

            <p className="text-sm text-[#475569] m-0">
              Call / WhatsApp: <a href="tel:+919384576852" className="rcx-textlink">+91 93845 76852</a> · Email:{" "}
              <a href="mailto:info@thoughtflows.in" className="rcx-textlink">info@thoughtflows.in</a>
            </p>

            <SectionImage
              src={heroSupportImg}
              alt="Your City, Your Academy, Our Support — Explore ThoughtFlows Medical Coding Franchise Opportunities"
            />
          </div>
        </div>
      </section>

      <FranchiseEnquiryModal
        isOpen={franchiseModalOpen}
        onClose={() => setFranchiseModalOpen(false)}
      />
    </div>
  );
};

export default Franchise;
