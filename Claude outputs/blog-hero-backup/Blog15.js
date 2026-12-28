import React, { useEffect, useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaUserEdit,
  FaCheckCircle,
  FaBookMedical,
  FaGraduationCap,
  FaShieldAlt,
  FaPhoneAlt,
  FaBuilding,
  FaGlobe,
  FaBullhorn,
  FaUsers,
  FaLaptopCode,
  FaHandshake,
  FaMapMarkerAlt,
  FaQuestionCircle,
  FaWhatsapp,
} from "react-icons/fa";
import FranchiseEnquiryModal from "../Franchise/FranchiseEnquiryModal";
import heroSupportImg from "../images/franchise/franchise-hero-support.jpg";
import digitalPresenceImg from "../images/franchise/franchise-digital-presence.jpg";
import trainerTeamImg from "../images/franchise/franchise-trainer-team.jpg";
import hrTaImg from "../images/franchise/franchise-hr-ta.jpg";
import bringToCityImg from "../images/franchise/franchise-bring-to-city.jpg";

export default function Blog15() {
  const [franchiseModalOpen, setFranchiseModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  const canonicalUrl = "https://thoughtflows.in/medical-coding-franchise-india";

  const topics = [
    { id: "intro", title: "1. Dream of Owning an Academy" },
    { id: "established-brand", title: "2. More Than a Franchise: An Established Brand" },
    { id: "courses-portfolio", title: "3. 120+ Courses Under One Brand" },
    { id: "digital-presence", title: "4. Digital Presence for Your Academy" },
    { id: "digital-marketing", title: "5. Complete Digital Marketing Support" },
    { id: "outdoor-marketing", title: "6. Beyond Digital: Outdoor Promotions" },
    { id: "trainer-team", title: "7. Dedicated Trainer Team" },
    { id: "hr-ta-teams", title: "8. Dedicated Talent Acquisition & HR Teams" },
    { id: "tech-ops", title: "9. Technology & Operational Support" },
    { id: "fofo-foco", title: "10. FOFO or FOCO Franchise Models" },
    { id: "investment", title: "11. Understanding the Investment" },
    { id: "costs-challenges", title: "12. Costs & Business Challenges" },
    { id: "who-can-apply", title: "13. Who Can Apply & Eligibility" },
    { id: "how-to-apply", title: "14. How to Become a Franchise Partner" },
    { id: "bring-to-city", title: "15. Bring ThoughtFlows to Your City" },
    { id: "your-city-support", title: "16. Your City. Your Academy. Our Support." },
  ];

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        headline:
          "Your City, Your Academy, Our Support: Explore ThoughtFlows Medical Coding Franchise Opportunities",
        description:
          "Explore ThoughtFlows Medical Coding Academy FOFO and FOCO franchise opportunities across Tier 1, Tier 2 and Tier 3 cities in India, backed by 15 branches, 120+ courses, 35,000+ CPC successes and 30,000+ placements.",
        image: heroSupportImg,
        datePublished: "2026-12-18",
        dateModified: "2026-12-18",
        author: {
          "@type": "Organization",
          name: "ThoughtFlows Medical Coding Academy",
          url: "https://thoughtflows.in/",
        },
        publisher: {
          "@type": "Organization",
          name: "ThoughtFlows Medical Coding Academy",
          logo: {
            "@type": "ImageObject",
            url: "https://www.thoughtflows.in/logo.svg",
          },
        },
        mainEntityOfPage: canonicalUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://thoughtflows.in/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://thoughtflows.in/blog" },
          { "@type": "ListItem", position: 3, name: "Medical Coding Franchise India", item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <div className="blog-theme-scope">
      <Helmet>
        <title>Your City, Your Academy, Our Support: ThoughtFlows Medical Coding Franchise Opportunities</title>
        <meta
          name="description"
          content="Explore ThoughtFlows Medical Coding Academy FOFO and FOCO franchise opportunities across India. Backed by 15 branches, 120+ courses, 35,000+ CPC successes and 30,000+ placements."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Your City, Your Academy, Our Support: Explore ThoughtFlows Medical Coding Franchise Opportunities"
        />
        <meta
          property="og:description"
          content="Explore ThoughtFlows Medical Coding Academy FOFO and FOCO franchise opportunities across India."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={heroSupportImg} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      {/* Hero Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #062447 0%, #0b3a66 58%, #0e6f7c 100%)",
          paddingTop: "120px",
          paddingBottom: "56px",
        }}
        className="px-4 sm:px-8 lg:px-14"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block bg-teal-400 text-[#062447] font-bold text-xs uppercase px-3.5 py-1 rounded-full tracking-wider">
              Franchise Opportunities · India
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-white">
              Your City, Your Academy, Our Support: Explore ThoughtFlows Medical Coding Franchise Opportunities
            </h1>

            <p className="text-sm sm:text-base text-teal-100/95 leading-relaxed">
              What if you could turn your dream of owning an academy into reality with an established education brand supporting you at every step?
            </p>
            <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
              With ThoughtFlows Medical Coding Academy, you can explore franchise opportunities across India and build your own academy backed by an established network of 15 branches, a portfolio of 120+ courses, 35,000+ students who have cleared the CPC examination and 30,000+ students placed in reputed companies.
            </p>

            {/* Trust Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              {[
                { val: "15", label: "Branches" },
                { val: "120+", label: "Courses" },
                { val: "35,000+", label: "CPC Certified" },
                { val: "30,000+", label: "Placed" },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className="bg-white/10 border border-white/15 rounded-xl px-3 py-2.5 text-center backdrop-blur-sm"
                >
                  <div className="text-lg font-extrabold text-teal-300 leading-tight">{s.val}</div>
                  <div className="text-[11px] font-medium text-gray-200">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Meta + CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setFranchiseModalOpen(true)}
                className="bg-amber-400 hover:bg-amber-500 text-[#062447] font-bold text-sm py-3 px-5 rounded-lg border-0 shadow-lg transition-colors"
              >
                Enquire About Franchise
              </button>
              <a
                href="https://wa.me/919384576852"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-3 px-5 rounded-lg no-underline shadow-lg transition-colors"
              >
                <FaWhatsapp /> Chat on WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-gray-300 text-xs pt-1">
              <span className="flex items-center gap-1.5">
                <FaUserEdit className="text-teal-300" /> ThoughtFlows Medical Coding Academy
              </span>
              <span className="flex items-center gap-1.5">
                <FaShieldAlt className="text-teal-300" /> FOFO &amp; FOCO Models
              </span>
              <span className="flex items-center gap-1.5">
                <FaCalendarAlt className="text-teal-300" /> December 18, 2026
              </span>
            </div>
          </div>

          {/* Right Visual Showcase */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-[#0b3a66]">
              <img
                src={heroSupportImg}
                alt="ThoughtFlows Medical Coding Academy Franchise Support Ecosystem"
                className="w-full h-64 sm:h-80 object-cover block"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-[#062447]/85 backdrop-blur-md text-white px-4 py-2.5 rounded-xl border border-white/15 flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                    Pan-India Expansion
                  </div>
                  <div className="text-sm font-semibold">
                    FOFO &amp; FOCO Franchise Partnership Models
                  </div>
                </div>
                <span className="bg-amber-400 text-[#062447] text-xs font-bold px-2.5 py-1 rounded-md whitespace-nowrap">
                  Since 2016
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl overflow-hidden border border-white/15 bg-white/10">
                <img
                  src={digitalPresenceImg}
                  alt="Digital Presence and Lead Generation Support"
                  className="w-full h-20 sm:h-24 object-cover block"
                />
                <div className="px-2.5 py-1.5 text-[11px] font-semibold text-white text-center">
                  Digital &amp; SEO Support
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/15 bg-white/10">
                <img
                  src={trainerTeamImg}
                  alt="Certified Medical Coding Trainer Team"
                  className="w-full h-20 sm:h-24 object-cover block"
                />
                <div className="px-2.5 py-1.5 text-[11px] font-semibold text-white text-center">
                  Trainer Recruitment
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/15 bg-white/10">
                <img
                  src={hrTaImg}
                  alt="HR and Talent Acquisition Support"
                  className="w-full h-20 sm:h-24 object-cover block"
                />
                <div className="px-2.5 py-1.5 text-[11px] font-semibold text-white text-center">
                  HR &amp; Placement Desk
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col-reverse lg:flex-row">
        {/* Left Container - Main Article */}
        <div className="w-full lg:w-3/4 bg-gray-100 p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-6">

            {/* Section 1: Intro */}
            <section id="intro" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <p className="text-base text-gray-700 leading-relaxed text-justify lg:hidden">
                What if you could turn your dream of owning an academy into reality with an established education brand supporting you at every step?
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify lg:hidden">
                With ThoughtFlows Medical Coding Academy, you can explore franchise opportunities across India and build your own academy backed by an established network of 15 branches, a portfolio of 120+ courses, 35,000+ students who have cleared the CPC examination and 30,000+ students placed in reputed companies.
              </p>
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold pt-2">
                Have you ever dreamed of owning an educational institution but wondered how much it takes to establish a brand, build a training team, attract students and manage an entire academy?
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Starting an education business is not just about setting up classrooms and offering courses. It requires a trusted brand, structured academic programmes, experienced trainers, digital visibility, marketing expertise, recruitment support and reliable operational systems.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Through our FOFO and FOCO franchise models, we invite entrepreneurs, existing educational institution owners, business owners, investors and eligible ThoughtFlows alumni to explore opportunities across Tier 1, Tier 2 and Tier 3 cities.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                But what makes a ThoughtFlows franchise different from starting an academy independently? It is not just the brand name. It is the complete business ecosystem and expertise that comes with the partnership.
              </p>
            </section>

            {/* Section 2: More Than a Franchise */}
            <section id="established-brand" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaBuilding className="text-teal-600 flex-shrink-0" />
                <span>More Than a Franchise: An Established Brand Behind Your Business</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Building a brand from scratch takes time, resources and consistent effort. You need to establish credibility, develop academic programmes, create awareness and earn the trust of students.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                With ThoughtFlows, you have the opportunity to enter the professional education industry under an established medical coding academy brand.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our network of 15 branches across India reflects our experience in delivering medical coding education and supporting students in their professional journeys.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                The ThoughtFlows franchise ecosystem brings together branding, technology, academics, digital marketing, recruitment, HR and operational expertise.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Instead of independently building every department and process, you get the opportunity to leverage an established support system while developing your own academy in your city.
              </p>
            </section>

            {/* Section 3: 120+ Courses */}
            <section id="courses-portfolio" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaGraduationCap className="text-teal-600 flex-shrink-0" />
                <span>120+ Courses: More Learning Opportunities Under One Brand</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Why limit your academy to just a few training programmes when students have different learning goals and career aspirations?
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                One of the key advantages of partnering with ThoughtFlows is access to a diverse portfolio of 120+ courses.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our training ecosystem includes medical coding certification preparation, specialised coding programmes and other professional learning opportunities.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Students can explore programmes across areas such as CPC, CIC, COC, CPMA, E/M, Emergency Department coding, Radiology, Anesthesia, HCC and several other specialised domains.
              </p>
              <p className="text-base text-gray-800 font-semibold">
                A wider course portfolio gives franchise partners the opportunity to:
              </p>
              <ul className="space-y-2 text-base text-gray-700 pl-1">
                {[
                  "Offer multiple learning pathways to students.",
                  "Cater to different educational and professional backgrounds.",
                  "Introduce specialised training programmes.",
                  "Expand course offerings based on local market demand.",
                  "Build opportunities for continued student engagement.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base font-bold text-teal-900 pt-1">
                120+ Courses. More Learning Choices. More Opportunities to Grow Your Academy.
              </p>
            </section>

            {/* Section 4: Digital Presence + Image Below */}
            <section id="digital-presence" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaGlobe className="text-teal-600 flex-shrink-0" />
                <span>Your Academy Needs a Digital Presence. We Help Build It.</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Today, a student&apos;s journey often begins with a Google search or social media discovery. Before visiting an academy, prospective students want to understand the courses, training facilities, credibility and career opportunities.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                That is why digital presence is an important part of the ThoughtFlows franchise ecosystem.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our support includes professional website development, dedicated branch landing pages, course information, enquiry forms, search engine optimisation, Google Business Profile optimisation, website content and digital enquiry generation.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                From helping students discover your academy through search engines to presenting your courses and collecting enquiries, we aim to provide a structured digital foundation for your business.
              </p>
              <p className="text-base text-gray-800 font-semibold leading-relaxed">
                Your academy gets more than a name on the internet. It gets a digital presence designed to help prospective students discover and connect with your institution.
              </p>
              <div className="pt-3">
                <img
                  src={digitalPresenceImg}
                  alt="Your Academy Needs a Digital Presence. We Help Build It."
                  className="w-full rounded-2xl shadow-md object-cover"
                  loading="lazy"
                />
              </div>
            </section>

            {/* Section 5: Complete Digital Marketing Support */}
            <section id="digital-marketing" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaBullhorn className="text-teal-600 flex-shrink-0" />
                <span>From Google to Instagram: Complete Digital Marketing Support</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Having a good academy is important, but reaching the right audience is equally essential.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows brings digital marketing expertise to support franchise-level visibility, brand awareness and student acquisition.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our digital marketing ecosystem covers multiple platforms and channels.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 text-base mb-2">Search and Performance Marketing</h3>
                  <ul className="space-y-1.5 text-sm text-gray-700">
                    <li>• Google Search Ads and Display Ads.</li>
                    <li>• Search Engine Optimisation (SEO).</li>
                    <li>• Local SEO and Google Business Profile.</li>
                    <li>• YouTube advertising.</li>
                    <li>• Search-based lead generation campaigns.</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 text-base mb-2">Social Media Marketing</h3>
                  <ul className="space-y-1.5 text-sm text-gray-700">
                    <li>• Instagram marketing, Reels and Stories.</li>
                    <li>• Facebook advertising and promotions.</li>
                    <li>• LinkedIn marketing and professional branding.</li>
                    <li>• YouTube videos and promotional campaigns.</li>
                    <li>• WhatsApp Business communication and engagement.</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-gray-900 text-base mb-2">Content and Creative Marketing</h3>
                  <ul className="space-y-1.5 text-sm text-gray-700">
                    <li>• Social media creatives and promotional posters.</li>
                    <li>• Educational videos and short-form content.</li>
                    <li>• Course awareness campaigns.</li>
                    <li>• Student success stories and testimonials.</li>
                    <li>• Promotional videos and campaign creatives.</li>
                  </ul>
                </div>
              </div>

              <p className="text-base text-gray-700 leading-relaxed text-justify pt-2">
                Our objective is to help franchise partners establish local visibility, connect with prospective students and generate relevant enquiries through suitable digital marketing strategies.
              </p>
            </section>

            {/* Section 6: Outdoor Marketing */}
            <section id="outdoor-marketing" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold">
                Beyond Digital: Take Your Brand to the Streets
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                A successful local marketing strategy should not depend entirely on online advertising.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Students and parents also discover educational institutions through outdoor promotions, local events and community visibility.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows supports outdoor and offline promotional activities to strengthen your academy&apos;s presence within your city.
              </p>
              <p className="text-base text-gray-800 font-semibold">This can include:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-base text-gray-700 pl-1">
                {[
                  "Outdoor hoardings and billboards.",
                  "Flex banners and promotional displays.",
                  "Building branding and signage.",
                  "Posters and local promotional materials.",
                  "Educational exhibitions and career events.",
                  "College seminars and awareness programmes.",
                  "Local community promotions.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                By combining digital marketing with outdoor branding, your academy can create visibility across multiple touchpoints.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Whether someone discovers your academy through Google, Instagram, YouTube or a local billboard, consistent branding helps build recognition and familiarity.
              </p>
            </section>

            {/* Section 7: Trainer Team + Image Below */}
            <section id="trainer-team" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaGraduationCap className="text-teal-600 flex-shrink-0" />
                <span>A Dedicated Trainer Team to Support Academic Excellence</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                At the heart of every successful academy is its training quality.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Developing a strong academic team and maintaining consistency across courses can be challenging, particularly when establishing a new institution.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows has a dedicated trainer team and structured academic resources to support its training ecosystem.
              </p>
              <p className="text-base text-gray-800 font-semibold">Our academic support includes:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-base text-gray-700 pl-1">
                {[
                  "Structured medical coding training modules.",
                  "CPC examination preparation resources.",
                  "Specialised coding programme frameworks.",
                  "Academic guidance and trainer coordination.",
                  "Learning materials and digital resources.",
                  "Training quality and academic process support.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                With access to a broad course portfolio and established training frameworks, franchise partners can focus on creating an organised learning environment and delivering a valuable student experience.
              </p>
              <div className="pt-3">
                <img
                  src={trainerTeamImg}
                  alt="A Dedicated Trainer Team to Support Academic Excellence"
                  className="w-full rounded-2xl shadow-md object-cover"
                  loading="lazy"
                />
              </div>
            </section>

            {/* Section 8: HR & TA Teams + Image Below */}
            <section id="hr-ta-teams" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaUsers className="text-teal-600 flex-shrink-0" />
                <span>Dedicated Talent Acquisition and HR Teams: The People Behind Your Academy</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                An academy is only as strong as the people who run it.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Recruiting qualified trainers, identifying suitable employees, managing onboarding and maintaining employee processes require dedicated attention.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows brings dedicated Talent Acquisition and HR teams to support its wider business ecosystem.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our Talent Acquisition team supports recruitment activities, candidate sourcing, screening and hiring coordination for relevant roles.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our HR team supports employee management processes, onboarding coordination, documentation, HR policies and administrative guidance.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                This gives franchise partners access to an established people-management support ecosystem instead of having to develop every recruitment and HR process independently.
              </p>
              <div className="pt-3">
                <img
                  src={hrTaImg}
                  alt="Dedicated Talent Acquisition and HR Teams — The People Behind Your Academy"
                  className="w-full rounded-2xl shadow-md object-cover"
                  loading="lazy"
                />
              </div>
            </section>

            {/* Section 9: Technology & Operational Support */}
            <section id="tech-ops" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaLaptopCode className="text-teal-600 flex-shrink-0" />
                <span>Technology and Operational Support to Make Academy Management Easier</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Running an academy involves several activities beyond teaching. Managing student enquiries, admissions, attendance, trainer coordination, learning resources and daily administration requires organised systems.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows brings technology-driven solutions and operational expertise to support the academy ecosystem.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our technology and operational support can include student management systems, digital learning platforms, trainer dashboards, enquiry and admission workflows, attendance tracking and operational reporting.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                These systems help create a more structured approach to academy management and support a consistent learning experience.
              </p>
            </section>

            {/* Section 10: FOFO or FOCO */}
            <section id="fofo-foco" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaHandshake className="text-teal-600 flex-shrink-0" />
                <span>FOFO or FOCO: Choose the Franchise Model That Fits Your Vision</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Every entrepreneur has a different business approach. Some prefer to manage their academy independently, while others prefer company-managed operations.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows offers two franchise models to explore.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-teal-50 p-5 rounded-xl border border-teal-200 space-y-2">
                  <h3 className="font-bold text-teal-900 text-lg">FOFO – Franchise Owned, Franchise Operated</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Under the FOFO model, you own and operate your academy. You manage the local infrastructure, staffing and day-to-day business activities while leveraging the ThoughtFlows brand and the agreed franchise support.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    This model is suitable for entrepreneurs who want direct involvement in managing and growing their education business.
                  </p>
                </div>
                <div className="bg-amber-50 p-5 rounded-xl border border-amber-200 space-y-2">
                  <h3 className="font-bold text-amber-900 text-lg">FOCO – Franchise Owned, Company Operated</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Under the FOCO model, you own the academy infrastructure and investment, while ThoughtFlows takes responsibility for operating the academy according to the agreed franchise arrangement.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    This model is suitable for partners who want to participate in the education business while having the company manage its operations.
                  </p>
                </div>
              </div>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Both models provide different approaches to ownership and management, allowing you to explore the arrangement that best aligns with your business goals.
              </p>
            </section>

            {/* Section 11: Investment */}
            <section id="investment" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold">
                Understanding the Investment: What Does a ThoughtFlows Franchise Include?
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Starting a medical coding academy is an important business decision. Every investor wants clarity about the investment, support structure, responsibilities and ongoing expenses.
              </p>
              <p className="text-base text-gray-800 font-semibold">
                Depending on the selected FOFO or FOCO model and the agreed franchise terms, the support ecosystem can cover:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-base text-gray-700 pl-1">
                {[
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
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 12: Costs & Business Challenges */}
            <section id="costs-challenges" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-5">
              <div className="space-y-3">
                <h2 style={{ color: "#1d4971" }} className="text-2xl font-bold">
                  How Are Training and Marketing Costs Managed?
                </h2>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Marketing and academic delivery are important investments in running an academy. Their costs and responsibilities should be clearly understood before entering a franchise partnership.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  The allocation of expenses depends on the selected franchise model, services included and commercial agreement.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  This may involve paid advertising budgets, outdoor promotional campaigns, trainer salaries, training resources, infrastructure and operational expenses.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  ThoughtFlows discusses these responsibilities with prospective franchise partners during the evaluation process so that both parties understand their financial commitments before proceeding.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  The objective is to establish a transparent partnership with clearly defined responsibilities.
                </p>
              </div>

              <hr className="border-gray-200" />

              <div className="space-y-3">
                <h2 style={{ color: "#1d4971" }} className="text-2xl font-bold">
                  What Happens If Your Academy Faces Business Challenges?
                </h2>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Every new business takes time to establish its presence, build awareness and develop a consistent student enquiry pipeline.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  If a franchise branch experiences lower-than-expected enquiries, admissions or business performance, the first step is to understand the reasons behind the situation.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  A performance review can examine local market demand, competition, digital marketing performance, lead quality, website visibility, enquiry follow-ups, admission conversion, course demand and trainer availability.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Based on the findings and agreed support arrangements, an improvement plan can be discussed between the franchise partner and ThoughtFlows.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  The objective is to identify gaps, improve execution and strengthen the branch&apos;s performance. While business results cannot be guaranteed, structured reviews and appropriate support can help partners make informed decisions.
                </p>
              </div>
            </section>

            {/* Section 13: Who Can Apply & Eligibility */}
            <section id="who-can-apply" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-5">
              <div className="space-y-3">
                <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold">
                  Who Can Apply for a ThoughtFlows Medical Coding Academy Franchise?
                </h2>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  You do not necessarily need to be an experienced medical coder or come from a medical education background to explore a ThoughtFlows franchise opportunity. However, establishing and managing an educational institution requires more than financial investment. It requires business understanding, entrepreneurial thinking and the commitment to build a sustainable education business.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  ThoughtFlows welcomes business-minded individuals who have the vision, financial readiness and ability to establish and grow an educational institution under an established brand.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  We welcome enquiries from different categories of prospective franchise partners, including individual entrepreneurs, existing educational institution owners, business owners, investors and aspiring entrepreneurs.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Individuals interested in starting their own education business can explore the opportunity, provided they have a basic understanding of business operations, financial planning and management responsibilities.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Existing schools, colleges, coaching centres and training institute owners can consider expanding their educational offerings into medical coding and professional training.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Business owners and investors with an understanding of business operations, financial planning and local market opportunities can also explore entering the professional education industry.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  ThoughtFlows students and alumni can also explore becoming franchise partners. Students who have successfully completed their medical coding programmes at ThoughtFlows, including CPC-certified professionals and experienced alumni, may already be familiar with our academic ecosystem, training approach and learning processes. Those interested in entrepreneurship can explore taking the ThoughtFlows brand to their hometown or preferred city and establishing their own medical coding academy.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Similarly, working medical coders and healthcare industry professionals who want to transition into entrepreneurship can consider this opportunity. Their industry knowledge and familiarity with medical coding can be valuable when combined with business understanding, financial readiness and the ability to manage an educational institution.
                </p>
                <p className="text-base text-gray-700 leading-relaxed text-justify">
                  Regional business partners with strong knowledge of their local markets, established business networks and an interest in bringing structured medical coding education to their cities are also encouraged to enquire.
                </p>
              </div>

              <div className="bg-teal-50 p-5 md:p-6 rounded-xl border border-teal-200 space-y-3">
                <h3 className="text-xl font-bold text-teal-900">Basic Eligibility and Partner Requirements</h3>
                <p className="text-sm md:text-base text-gray-700">
                  To become a ThoughtFlows franchise partner, applicants should ideally demonstrate:
                </p>
                <ul className="space-y-2 text-sm md:text-base text-gray-700">
                  <li><strong>Business Knowledge:</strong> A basic understanding of business management, operations, financial planning and decision-making.</li>
                  <li><strong>Entrepreneurial Mindset:</strong> The ability to identify business opportunities, take initiative and work towards long-term business growth.</li>
                  <li><strong>Financial Readiness:</strong> Sufficient financial capacity to establish, operate and sustain the academy.</li>
                  <li><strong>Market Understanding:</strong> Knowledge of the proposed city&apos;s education market, local competition and potential student audience.</li>
                  <li><strong>Business Commitment:</strong> A genuine interest in establishing and developing an educational institution.</li>
                  <li><strong>Management Capabilities:</strong> The ability to coordinate with academic, marketing, HR and operational teams.</li>
                  <li><strong>Brand Commitment:</strong> Willingness to maintain ThoughtFlows&apos; brand standards, academic processes and franchise guidelines.</li>
                </ul>
                <p className="text-sm text-gray-700 pt-1">
                  Medical coding experience is not mandatory. However, business knowledge, entrepreneurial capability, investment readiness and a long-term commitment to the education industry are important considerations during franchise evaluation.
                </p>
                <p className="text-sm text-gray-700">
                  Prospective partners are evaluated based on their business objectives, financial readiness, proposed location, infrastructure availability and overall suitability for the franchise partnership.
                </p>
              </div>
            </section>

            {/* Section 14: How to Become a Partner */}
            <section id="how-to-apply" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold">
                How to Become a ThoughtFlows Franchise Partner
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Becoming a franchise partner involves understanding the business opportunity, evaluating the proposed location and selecting the right operating model.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                The process begins with an enquiry and progresses through the following stages.
              </p>
              <ol className="space-y-3 text-base text-gray-700">
                {[
                  {
                    t: "Franchise Enquiry",
                    d: "Submit your interest in starting a ThoughtFlows Medical Coding Academy. Share your contact information, preferred city and basic business details.",
                  },
                  {
                    t: "Initial Discussion",
                    d: "Our team discusses the franchise opportunity, available business models, support structure and your expectations.",
                  },
                  {
                    t: "Business and Location Evaluation",
                    d: "The proposed location, local education market, infrastructure availability and business readiness are evaluated.",
                  },
                  {
                    t: "Franchise Model and Investment Discussion",
                    d: "Explore the FOFO and FOCO models, understand investment requirements, responsibilities, cost allocation and commercial terms.",
                  },
                  {
                    t: "Agreement and Approval",
                    d: "Once both parties agree on the proposed arrangement, the required documentation, due diligence and franchise agreement process are completed.",
                  },
                  {
                    t: "Academy Setup and Launch Preparation",
                    d: "The next stage involves branding, infrastructure preparation, website and digital presence, trainer and HR coordination, academic preparation and marketing planning.",
                  },
                  {
                    t: "Academy Launch and Ongoing Support",
                    d: "After launch, the academy operates according to the selected franchise model, with the agreed academic, marketing, technology and operational support.",
                  },
                ].map((s, i) => (
                  <li key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="font-bold text-gray-900">{i + 1}. {s.t}</div>
                    <div className="text-sm text-gray-700 mt-1">{s.d}</div>
                  </li>
                ))}
              </ol>

              <div className="bg-amber-50 p-5 rounded-xl border border-amber-200 space-y-2 mt-4">
                <h3 className="font-bold text-amber-900 text-lg flex items-center gap-2">
                  <FaQuestionCircle /> How Long Does Franchise Approval Take?
                </h3>
                <p className="text-sm md:text-base text-gray-700">
                  The approval timeline depends on factors such as location evaluation, business verification, infrastructure readiness, documentation and agreement finalisation.
                </p>
                <p className="text-sm md:text-base text-gray-700">
                  The expected timeline can be discussed with the ThoughtFlows franchise team once the initial enquiry and location details have been reviewed.
                </p>
              </div>
            </section>

            {/* Section 15: Bring ThoughtFlows to Your City + Image Below */}
            <section id="bring-to-city" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                <FaMapMarkerAlt className="text-teal-600 flex-shrink-0" />
                <span>Bring ThoughtFlows to Your City: Opportunities Across India</span>
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Professional education should reach students wherever opportunities are growing.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows is exploring franchise opportunities across Tier 1, Tier 2 and Tier 3 cities in India.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Metropolitan cities offer established education and business markets. Tier 2 cities present opportunities to reach growing student communities, while Tier 3 cities offer the potential to bring specialised professional training closer to aspiring learners.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                The right location is an important factor in establishing an academy. Student demand, local competition, accessibility, infrastructure and regional education markets all play a role in evaluating a proposed branch.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Whether you are considering a metropolitan location or an emerging city, you can connect with the ThoughtFlows team to discuss the availability and suitability of a franchise opportunity in your preferred location.
              </p>
              <p className="text-base font-semibold text-teal-900">
                Your city could be the next destination for a ThoughtFlows Medical Coding Academy.
              </p>
              <div className="pt-3">
                <img
                  src={bringToCityImg}
                  alt="Bring ThoughtFlows to Your City — Opportunities Across India"
                  className="w-full rounded-2xl shadow-md object-cover"
                  loading="lazy"
                />
              </div>
            </section>

            {/* Section 16: Your City. Your Academy. Our Support. + Final Image Below */}
            <section id="your-city-support" className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 style={{ color: "#1d4971" }} className="text-2xl md:text-3xl font-bold">
                Your City. Your Academy. Our Support.
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Starting an academy does not mean you have to build every department, process and resource independently.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Think about everything required to establish an education business: a recognised brand, a professional website, digital marketing, outdoor promotions, structured training modules, qualified trainers, recruitment, HR, technology and operational systems.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows brings these elements together through its franchise ecosystem.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                With 15 branches across India, a portfolio of 120+ courses, 35,000+ CPC examination successes and 30,000+ student placements, we offer an opportunity to build your own academy with the backing of an established education network.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Our vision goes beyond expanding the number of branches. It is about building a wider network of medical coding education institutions supported by a consistent academic and business ecosystem.
              </p>
              <h3 className="text-xl font-bold text-gray-900 pt-2">
                Ready to become a ThoughtFlows franchise partner?
              </h3>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Whether you are an entrepreneur, an existing institution owner, an investor or a ThoughtFlows alumnus aspiring to become a business owner, explore our FOFO and FOCO franchise opportunities.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Discuss your preferred city and discover how our brand, marketing, academic, trainer, Talent Acquisition, HR and technology support can help you establish your own academy.
              </p>
              <p className="text-base font-bold text-teal-900">Your City. Your Academy. Our Support.</p>
              <p className="text-base font-bold text-gray-900">
                Become a ThoughtFlows Medical Coding Academy Franchise Partner Today.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setFranchiseModalOpen(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-sm py-2.5 px-5 rounded-lg border-0 transition-colors"
                >
                  Enquire About Franchise
                </button>
                <a
                  href="https://wa.me/919384576852"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-2.5 px-5 rounded-lg no-underline transition-colors"
                >
                  <FaWhatsapp /> Chat on WhatsApp
                </a>
              </div>

              <div className="pt-3">
                <img
                  src={heroSupportImg}
                  alt="Your City, Your Academy, Our Support — Explore ThoughtFlows Medical Coding Franchise Opportunities"
                  className="w-full rounded-2xl shadow-md object-cover"
                  loading="lazy"
                />
              </div>
            </section>

          </div>
        </div>

        {/* Right Sidebar - Sticky Table of Contents & Quick Contact */}
        <div className="w-full lg:w-1/4 bg-white p-4 md:p-6">
          <div className="sticky" style={{ top: "90px" }}>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
              <h3 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                <FaBookMedical className="text-teal-600" />
                <span>Table of Contents</span>
              </h3>
              <ul className="space-y-2">
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <a
                      href={`#${topic.id}`}
                      className="text-xs text-teal-700 hover:text-teal-900 hover:underline block leading-relaxed"
                    >
                      {topic.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-teal-700 to-slate-800 rounded-xl p-5 text-white text-center">
              <FaPhoneAlt className="mx-auto mb-3 text-teal-300 text-xl" />
              <h3 className="font-bold text-sm mb-2">Franchise Enquiry</h3>
              <p className="text-xs text-gray-300 mb-4">
                Connect with the ThoughtFlows franchise team to discuss FOFO &amp; FOCO opportunities in your city.
              </p>
              <a
                href="tel:+919384576852"
                className="block bg-teal-400 hover:bg-teal-300 text-slate-900 font-bold text-sm py-2 px-4 rounded-lg transition-colors no-underline"
              >
                093845 76852
              </a>
              <Link
                to="/contact"
                className="block mt-2 text-xs text-teal-300 hover:text-white hover:underline"
              >
                Visit Contact Page →
              </Link>
            </div>
          </div>
        </div>
      </div>
      <FranchiseEnquiryModal
        isOpen={franchiseModalOpen}
        onClose={() => setFranchiseModalOpen(false)}
      />
    </div>
  );
}
