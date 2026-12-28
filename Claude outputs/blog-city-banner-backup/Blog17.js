import React, { useContext, useEffect } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaUserEdit,
  FaCheckCircle,
  FaShieldAlt,
  FaBriefcase,
  FaRupeeSign,
  FaGraduationCap,
  FaClipboardCheck,
  FaLaptopMedical,
  FaWhatsapp,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { PopupContext } from "../context/PopupContext";
import heroImg from "../images/Blog/medical-coding-companies-in-bangalore/bangalore-companies-hero.jpg";
import salaryImg from "../images/Blog/medical-coding-companies-in-bangalore/bangalore-salary.jpg";
import getHiredImg from "../images/Blog/medical-coding-companies-in-bangalore/bangalore-get-hired.jpg";
import readyToApplyImg from "../images/Blog/medical-coding-companies-in-bangalore/bangalore-ready-to-apply.jpg";

export default function Blog17() {
  const { setIsOpen } = useContext(PopupContext);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  const canonicalUrl = "https://www.thoughtflows.in/blog/medical-coding-companies-in-bangalore";

  const topics = [
    { id: "employers", title: "1. Employers in Public Listings" },
    { id: "freshers", title: "2. Companies Hiring Freshers" },
    { id: "salary", title: "3. Medical Coding Salary in Bangalore" },
    { id: "qualifications", title: "4. Qualifications and Skills" },
    { id: "how-to-get-hired", title: "5. How to Get Hired" },
    { id: "training", title: "6. Medical Coding Training in Bangalore" },
    { id: "faqs", title: "7. Frequently Asked Questions" },
    { id: "ready-to-apply", title: "8. Ready to Apply?" },
  ];

  const employers = [
    {
      name: "Calpion",
      url: "https://www.calpion.com/career/trainee-medical-coder",
      type: "Healthcare technology and medical billing solutions",
      details:
        "Its careers page lists a Trainee Medical Coder position in Bangalore. Responsibilities include analysing medical records and assigning CPT and ICD codes.",
    },
    {
      name: "Omega Healthcare",
      url: "https://www.omegahms.com/careers/india/medical-coding-jobs/bangalore",
      type: "Healthcare operations and RCM services",
      details:
        "Its Bangalore medical coding careers page discusses opportunities for freshers and experienced coders, and outlines the application and selection process.",
    },
    {
      name: "Vee Healthtek",
      url: "https://careers.veehealthtek.com/current-openings/healthcare-job-openings",
      type: "Healthcare RCM and medical coding services",
      details:
        "Its openings include medical coder, senior coder and quality analyst positions across locations including Bangalore. Several listed coding roles ask for around 1–6 years of experience.",
    },
  ];

  const salaryRows = [
    { role: "Trainee medical coder", salary: "₹17,000–₹20,000" },
    { role: "Junior medical coder", salary: "₹16,000–₹27,000" },
  ];

  const faqs = [
    {
      q: "1. Which medical coding companies are in Bangalore?",
      a: "Companies such as Calpion, Omega Healthcare and Vee Healthtek have published medical coding career information or job openings connected to Bangalore. Check their official career pages for current vacancies and eligibility requirements.",
    },
    {
      q: "2. Can freshers get medical coding jobs in Bangalore?",
      a: "Some employers consider freshers for trainee and entry-level roles, but many listings ask for experience or certification. Training, coding knowledge and practice on sample medical records can help candidates prepare for these opportunities.",
    },
    {
      q: "3. What qualification is required for medical coding jobs in Bangalore?",
      a: "Some employers prefer life science, nursing, pharmacy or related healthcare graduates, while others accept graduates from different streams. Requirements vary by company and role.",
    },
    {
      q: "4. Is CPC certification required for medical coding jobs?",
      a: "Not always. Some employers prefer or require credentials such as CPC, CRC or CCS, depending on the position. Check each job description before applying.",
    },
    {
      q: "5. What is the starting salary for a medical coder in Bangalore in 2027?",
      a: "According to Glassdoor, the estimated salary is around ₹17,000 to ₹20,000 per month for trainee medical coders and ₹16,000 to ₹27,000 per month for junior medical coders in Bangalore (checked December 2026). These figures are a general reference, not a guaranteed 2027 pay scale. Actual pay depends on the employer, your qualifications and the job role.",
    },
    {
      q: "6. Can I work from home as a medical coder in Bangalore?",
      a: "Some employers advertise remote or hybrid medical coding positions, but many roles are office-based. Remote opportunities may also require prior experience, so check the work arrangement mentioned in each job listing.",
    },
    {
      q: "7. How can I prepare for a medical coding interview?",
      a: "Revise medical terminology, anatomy and coding guidelines, and practise reading sample medical records. Employers may also ask questions based on practical coding scenarios, depending on the role.",
    },
  ];

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        headline: "Medical Coding Companies in Bangalore: Salary, Freshers & How to Get Hired (2027)",
        description:
          "Explore medical coding companies in Bangalore, fresher salary ranges and how to get hired. Prepare with online training from ThoughtFlows Academy. Book a free demo!",
        image: heroImg,
        author: {
          "@type": "Organization",
          name: "ThoughtFlows Medical Coding Academy",
          url: "https://www.thoughtflows.in",
        },
        publisher: {
          "@type": "Organization",
          name: "ThoughtFlows Medical Coding Academy",
          url: "https://www.thoughtflows.in",
        },
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
        mainEntityOfPage: canonicalUrl,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="blog-container">
      <Helmet>
        <title>Medical Coding Companies in Bangalore: How to Get Hired in 2027</title>
        <meta
          name="description"
          content="Explore medical coding companies in Bangalore, fresher salary ranges and how to get hired. Prepare with online training from ThoughtFlows Academy. Book a free demo!"
        />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      {/* Hero Header - Mobile */}
      <div className="lg:hidden bg-[#112840] text-white px-5 pt-28 pb-10">
        <span className="inline-block bg-teal-500 text-gray-900 font-bold text-xs uppercase px-3 py-1 rounded-full mb-3 tracking-wider">
          Bangalore Career Guide · 2027
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-white">
          Medical Coding Companies in Bangalore: Salary, Freshers &amp; How to Get Hired (2027)
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-gray-300 text-xs mt-4">
          <span className="flex items-center gap-1">
            <FaUserEdit className="text-teal-400" /> ThoughtFlows Medical Coding Academy
          </span>
          <span className="flex items-center gap-1">
            <FaCalendarAlt className="text-teal-400" /> Last reviewed: December 2026
          </span>
        </div>
        <div className="bg-white text-gray-700 rounded-xl p-4 mt-5 text-sm leading-relaxed space-y-2">
          <p>
            Looking for medical coding companies in Bangalore? The city has hospitals, revenue cycle management (RCM) firms and healthcare technology companies that hire medical coders, from freshers to experienced professionals. Medical coders convert diagnoses, procedures and healthcare services into standard codes used for medical records, billing and insurance claims.
          </p>
          <p>
            This guide covers companies with a presence in Bangalore and publicly available job listings, opportunities for freshers, salary expectations and practical steps to get hired. Openings, eligibility criteria and pay vary between employers and over time, so check each company&apos;s career page before you apply.
          </p>
        </div>
      </div>

      {/* Hero Header - Desktop */}
      <div
        style={{
          width: "auto",
          background: "linear-gradient(90deg, #112840 50%, #f0f4f8 50%)",
          height: "auto",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "135px",
          paddingBottom: "55px",
          paddingLeft: "60px",
          paddingRight: "60px",
        }}
        className="hidden lg:flex"
      >
        <div style={{ width: "50%", paddingRight: "30px" }}>
          <span className="inline-block bg-teal-500 text-gray-900 font-bold text-xs uppercase px-3 py-1 rounded-full mb-3 tracking-wider">
            Bangalore Career Guide · 2027
          </span>
          <h1
            style={{
              color: "white",
              fontSize: "30px",
              fontWeight: "bold",
              lineHeight: "1.35",
            }}
          >
            Medical Coding Companies in Bangalore: Salary, Freshers &amp; How to Get Hired (2027)
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm mt-4">
            <span className="flex items-center gap-2">
              <FaUserEdit className="text-teal-400" /> By ThoughtFlows Medical Coding Academy
            </span>
            <span className="flex items-center gap-2">
              <FaShieldAlt className="text-teal-400" /> Verified Career Guide
            </span>
            <span className="flex items-center gap-2">
              <FaCalendarAlt className="text-teal-400" /> Last reviewed: December 2026
            </span>
          </div>
        </div>

        <div
          style={{
            background: "white",
            width: "44%",
            padding: "28px",
            borderRadius: "12px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          }}
        >
          <p className="text-sm text-gray-700 leading-relaxed">
            Looking for medical coding companies in Bangalore? The city has hospitals, revenue cycle management (RCM) firms and healthcare technology companies that hire medical coders, from freshers to experienced professionals. Medical coders convert diagnoses, procedures and healthcare services into standard codes used for medical records, billing and insurance claims.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">
            This guide covers companies with a presence in Bangalore and publicly available job listings, opportunities for freshers, salary expectations and practical steps to get hired. Openings, eligibility criteria and pay vary between employers and over time, so check each company&apos;s career page before you apply.
          </p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col-reverse lg:flex-row">
        {/* Left Container - Main Article */}
        <div className="w-full lg:w-3/4 bg-gray-100 p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Hero Image */}
            <div>
              <img
                src={heroImg}
                alt="Medical Coding Companies in Bangalore: Salary, Freshers & How to Get Hired (2027)"
                className="w-full rounded-xl shadow-md object-cover"
              />
            </div>

            {/* Section 1: Employers in Public Listings */}
            <section id="employers" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-teal-800">
                <FaBriefcase className="text-xl" />
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Medical Coding Companies in Bangalore: Employers in Public Listings
                </h2>
              </div>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Medical coding opportunities in Bangalore are available across healthcare technology and revenue cycle management (RCM) companies. Their career pages show different types of roles, from entry-level positions to experienced medical coder and quality analyst roles.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                The following companies have published medical coding career information or job listings connected to Bangalore. This is a career research list, not a ranking.
              </p>

              <div className="overflow-x-auto pt-2">
                <table className="w-full text-sm text-left border-collapse border border-gray-200 rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-[#112840] text-white">
                      <th className="p-3 font-semibold border border-gray-200">Company</th>
                      <th className="p-3 font-semibold border border-gray-200">Type of organisation</th>
                      <th className="p-3 font-semibold border border-gray-200">
                        Medical coding opportunities and requirements
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {employers.map((emp, idx) => (
                      <tr key={idx} className={idx % 2 === 1 ? "bg-gray-50" : "bg-white"}>
                        <td className="p-3 border border-gray-200 font-semibold text-teal-800">
                          <a
                            href={emp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:underline"
                          >
                            {emp.name} <FaExternalLinkAlt className="text-xs" />
                          </a>
                        </td>
                        <td className="p-3 border border-gray-200 text-gray-700">{emp.type}</td>
                        <td className="p-3 border border-gray-200 text-gray-700">{emp.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-gray-500 italic">
                Information checked against company career pages in December 2026. Openings, locations and eligibility requirements change, so check each page before applying.
              </p>

              <div className="bg-teal-50 border-l-4 border-teal-600 p-4 rounded-r-lg space-y-2">
                <h3 className="text-base md:text-lg font-bold text-teal-900">
                  What Job Seekers Should Take from These Listings
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>
                      Many coding roles ask for prior experience, while entry-level positions may be open to freshers. Practical coding knowledge and relevant certification can strengthen an application, depending on the employer&apos;s requirements.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>
                      Experienced coders may find openings in specialised areas such as inpatient, emergency medicine and surgery coding.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>
                      Employers may assess medical terminology, anatomy, coding guidelines and practical coding skills, depending on the role.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                    <span>
                      These companies are independent employers. Their inclusion here does not indicate a recruitment partnership with ThoughtFlows or guarantee a job.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 2: Freshers */}
            <section id="freshers" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                Medical Coding Companies Hiring Freshers in Bangalore
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Medical coding jobs for freshers in Bangalore often start with trainee and junior roles. Some employers consider candidates without prior coding experience, while many listings ask for experience, certification or a relevant degree.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Omega Healthcare&apos;s Bangalore careers page, for example, mentions opportunities for freshers. Trainee and junior coding positions may also appear on job portals and individual company career pages. Eligibility and openings vary, so read each job description carefully before applying.
              </p>
              <p className="text-sm text-teal-800 font-semibold">
                See the <a href="#qualifications" className="underline">qualifications and skills below</a> for what listings usually ask for.
              </p>
            </section>

            {/* Section 3: Salary */}
            <section id="salary" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-teal-800">
                <FaRupeeSign className="text-xl" />
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Medical Coding Salary in Bangalore
                </h2>
              </div>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Medical coding salaries in Bangalore vary with experience, coding knowledge, certification, job responsibilities and the employer. Freshers usually start in trainee or junior roles, while experienced and specialised coders may earn more.
              </p>

              <div className="pt-1">
                <img
                  src={salaryImg}
                  alt="Medical Coding Salary in Bangalore"
                  className="w-full rounded-xl shadow-sm object-cover"
                />
              </div>

              <div className="overflow-x-auto pt-2">
                <table className="w-full text-sm text-left border-collapse border border-gray-200 rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-[#112840] text-white">
                      <th className="p-3 font-semibold border border-gray-200">Role</th>
                      <th className="p-3 font-semibold border border-gray-200">Reported monthly salary (Glassdoor)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salaryRows.map((row, idx) => (
                      <tr key={idx} className={idx % 2 === 1 ? "bg-gray-50" : "bg-white"}>
                        <td className="p-3 border border-gray-200 font-semibold text-gray-900">{row.role}</td>
                        <td className="p-3 border border-gray-200 font-semibold text-teal-800">{row.salary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-base text-gray-700 leading-relaxed text-justify">
                AmbitionBox also provides company-specific salary estimates. For example, at one RCM company, AGS Health, the reported salary range for medical coders in Bangalore is approximately ₹2 lakh–₹5.5 lakh per year for candidates with 0–5 years of experience.
              </p>
              <p className="text-xs text-gray-500 italic">
                Figures are reported estimates from public salary platforms, checked in December 2026. They are not guaranteed offers, and actual pay depends on the employer and role.
              </p>

              <h3 className="text-lg font-bold text-gray-900 pt-2">What Affects a Medical Coder&apos;s Salary?</h3>
              <ul className="space-y-2 text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Experience:</strong> Practical coding experience can lead to higher-paying roles.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Certification:</strong> Credentials such as CPC can strengthen your profile, depending on the employer.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Specialisation:</strong> Inpatient, surgery and risk adjustment coding can influence pay.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Coding accuracy:</strong> Employers value coders who apply guidelines correctly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Employer and role:</strong> Pay differs between hospitals, RCM firms and healthcare technology companies.</span>
                </li>
              </ul>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Freshers should focus on building coding knowledge, improving accuracy and gaining practical experience, not on a salary figure alone. Compare the job description and the offered package before accepting a position.
              </p>
            </section>

            {/* Section 4: Qualifications and Skills */}
            <section id="qualifications" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-teal-800">
                <FaGraduationCap className="text-xl" />
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Qualifications and Skills for Medical Coding Jobs in Bangalore
                </h2>
              </div>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Medical coding employers in Bangalore look for candidates who can read medical records and apply standard coding guidelines accurately. Requirements vary by company and role, so check each job description.
              </p>

              <h3 className="text-lg font-bold text-gray-900">What Job Listings Commonly Ask For</h3>
              <ul className="space-y-2 text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Education:</strong> Some listings ask for a life science degree, while others accept graduates from different streams, depending on the position.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Certification:</strong> Some employers prefer or require relevant credentials such as CPC, CRC or CCS, depending on the coding role.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Coding knowledge:</strong> ICD-10-CM, CPT and HCPCS Level II are commonly used in US healthcare coding roles.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Healthcare context:</strong> Some roles ask for knowledge of US healthcare and coding, since some Bangalore teams support US healthcare clients.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Experience:</strong> Entry-level roles may accept freshers, while specialised positions often ask for one or more years of coding experience.</span>
                </li>
              </ul>

              <h3 className="text-lg font-bold text-gray-900 pt-2">Skills That Help You Stand Out</h3>
              <ul className="space-y-2 text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Medical terminology, anatomy and physiology:</strong> The foundation for understanding patient records.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Documentation review:</strong> Identifying details that affect code selection.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Attention to detail:</strong> Applying coding rules accurately and consistently.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>Communication:</strong> Understanding instructions and raising documentation queries clearly.</span>
                </li>
              </ul>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                You can build these skills through structured learning and practice using sample medical records. This preparation can also help you handle coding assessments during interviews.
              </p>
            </section>

            {/* Section 5: How to Get Hired */}
            <section id="how-to-get-hired" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-teal-800">
                <FaClipboardCheck className="text-xl" />
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  How to Get Hired at Medical Coding Companies in Bangalore
                </h2>
              </div>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Getting a medical coding job takes more than meeting the educational requirements. You need a clear resume, a good understanding of the job description and the ability to show your coding knowledge during selection.
              </p>

              <div className="pt-1">
                <img
                  src={getHiredImg}
                  alt="How to Get Hired at Medical Coding Companies in Bangalore"
                  className="w-full rounded-xl shadow-sm object-cover"
                />
              </div>

              <div className="space-y-4 pt-2">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">1. Search for the Right Openings</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    Check company career pages and job portals such as LinkedIn, Naukri and Indeed. Useful search terms include:
                  </p>
                  <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                    <li>Medical Coder, Bangalore</li>
                    <li>Trainee Medical Coder, Bangalore</li>
                    <li>Junior Medical Coder, Bangalore</li>
                    <li>CPC Medical Coder, Bangalore</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">2. Read the Requirements Carefully</h3>
                  <p className="text-sm text-gray-700">
                    Check whether the role is for freshers or experienced coders. Review the required certification, coding speciality, work location and shift timings before you apply.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">3. Prepare a Focused Resume</h3>
                  <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                    <li>Show your degree, healthcare background (if any), training and certification status.</li>
                    <li>Mention ICD-10-CM, CPT and HCPCS Level II training, and any practice on sample medical records.</li>
                    <li>Tailor it to each listing, using the terms in the job description where they truthfully apply.</li>
                    <li>Include only the certifications and experience you have actually completed.</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">4. Apply Directly and Follow Up</h3>
                  <p className="text-sm text-gray-700">
                    Apply on the company&apos;s own career page when possible, and keep a note of the positions you have applied for. If you do not receive an update, you can send a short, polite follow-up.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-2">5. Prepare for the Interview</h3>
                  <p className="text-sm text-gray-700">
                    Interviews may cover medical terminology, anatomy, coding guidelines and practical coding scenarios. Revise the fundamentals and practise reading sample medical records before you attend.
                  </p>
                </div>
              </div>

              <p className="text-base text-gray-700 leading-relaxed text-justify">
                A focused search, an accurate resume and regular coding practice can help you prepare for job opportunities at medical coding companies in Bangalore.
              </p>
            </section>

            {/* Section 6: Training */}
            <section id="training" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-teal-800">
                <FaLaptopMedical className="text-xl" />
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                  Medical Coding Training in Bangalore to Prepare for These Jobs
                </h2>
              </div>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Candidates preparing for medical coding jobs in Bangalore need more than theoretical knowledge. Understanding medical terminology, coding systems and guidelines, along with regular coding practice, can help them prepare for employer assessments and interviews.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                If you prefer guided learning, ThoughtFlows Medical Coding Academy has been providing medical coding training since 2016 and is listed as an{" "}
                <a
                  href="https://www.aapc.com/education/global/medical-billing-and-coding-training-in-india"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-800 font-semibold underline"
                >
                  AAPC Licensed Education Provider
                </a>
                . Students in Bangalore can attend live online classes from home, with trainer-led sessions, coding concepts and practical exercises.
              </p>
              <p className="text-base font-semibold text-gray-800">Available training programmes include:</p>
              <ul className="space-y-2 text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>CPC:</strong> Certified Professional Coder preparation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>CIC:</strong> Inpatient coding preparation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>CPMA:</strong> Medical auditing preparation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>CRC:</strong> Risk adjustment coding preparation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheckCircle className="text-teal-600 mt-1 flex-shrink-0" />
                  <span><strong>CPB:</strong> Medical billing preparation.</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600">
                Training helps you prepare for certification exams, but completing a programme does not automatically award an AAPC credential. You must meet the applicable requirements and pass the exam.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows Medical Coding Academy also provides placement assistance and interview guidance to support learners as they prepare for employment opportunities.
              </p>
              <p className="text-base text-gray-700">
                Explore our{" "}
                <Link to="/medical-coding-course-bangalore" className="text-teal-800 font-semibold underline">
                  medical coding course in Bangalore
                </Link>{" "}
                to check programme details and book a free demo class.
              </p>
            </section>

            {/* Section 7: FAQs */}
            <section id="faqs" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                Medical Coding Companies in Bangalore: Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900 text-base mb-1">{faq.q}</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8: Ready to Apply */}
            <section id="ready-to-apply" className="bg-white rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                Ready to Apply to Medical Coding Companies in Bangalore?
              </h2>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                Medical coding companies in Bangalore include healthcare technology firms and RCM organisations that hire at different experience levels. Whether you are a fresher or an experienced professional, understanding employer requirements, building your coding skills and preparing for interviews can help you work towards your career goals.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                If you are planning to enter the field, structured training and practice on sample medical records can help you prepare for certification exams and job assessments.
              </p>
              <p className="text-base text-gray-700 leading-relaxed text-justify">
                ThoughtFlows Academy offers live online medical coding training for students in Bangalore, with placement assistance and interview guidance. Explore our{" "}
                <Link to="/medical-coding-course-bangalore" className="text-teal-800 font-semibold underline">
                  online medical coding classes
                </Link>{" "}
                and book a free demo to learn more about the available programmes.
              </p>

              <div className="pt-1">
                <img
                  src={readyToApplyImg}
                  alt="Ready to Apply to Medical Coding Companies in Bangalore?"
                  className="w-full rounded-xl shadow-sm object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-sm py-2.5 px-5 rounded-lg border-0 transition-colors"
                >
                  Book a Free Demo Class
                </button>
                <a
                  href="https://wa.me/919384576852"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-2.5 px-5 rounded-lg no-underline transition-colors"
                >
                  <FaWhatsapp /> Chat with us
                </a>
              </div>
            </section>
          </div>
        </div>

        {/* Right Sidebar - Table of Contents */}
        <aside className="w-full lg:w-1/4 bg-gray-100 p-4 md:p-8 lg:pl-0">
          <div className="lg:sticky lg:top-28 space-y-6">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
              <h3 className="text-base font-bold text-gray-900 mb-3 border-b pb-2">
                In This Guide
              </h3>
              <ul className="space-y-2 text-sm">
                {topics.map((topic) => (
                  <li key={topic.id}>
                    <a
                      href={`#${topic.id}`}
                      className="text-gray-700 hover:text-teal-700 font-medium block py-1 transition-colors"
                    >
                      {topic.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#112840] text-white rounded-xl p-5 shadow-md space-y-3">
              <h3 className="text-base font-bold text-white">
                Preparing for Bangalore Coding Jobs?
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Join ThoughtFlows live online CPC, CIC, CPMA, CRC &amp; CPB training with practical chart practice and placement support.
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="w-full bg-teal-500 hover:bg-teal-400 text-gray-900 font-bold text-xs py-2.5 px-4 rounded-lg border-0 transition-colors"
              >
                Book a Free Demo Class
              </button>
              <Link
                to="/medical-coding-course-bangalore"
                className="block text-center text-xs text-teal-300 hover:underline pt-1"
              >
                View Bangalore Course Details →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
