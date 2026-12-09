import React from "react";
import { BookOpen, HeartPulse, GraduationCap, Cpu, Sparkles, Briefcase, Plane, RefreshCw } from "lucide-react";
import { LuxSection, LuxHead, LuxValues } from "../common/LuxSections";

const KochiChoice = () => {
  const audiences = [
    { icon: HeartPulse, title: "Life Science & Paramedical Graduates", text: "Nursing, Pharmacy, Microbiology, Biotechnology, Physiotherapy, Zoology, Botany and allied health graduates can apply their subject knowledge directly in medical coding." },
    { icon: GraduationCap, title: "Arts, Commerce & Other Graduates", text: "BA, BCom, BBA, BSc, BCA and other graduates can build a healthcare career from scratch. We teach every concept from the fundamentals." },
    { icon: Cpu, title: "Engineering & IT Graduates", text: "BTech and computer graduates can move into the growing healthcare RCM and health-tech industry, where both coding and technical skills are valued." },
    { icon: Sparkles, title: "Freshers & Recent Graduates", text: "Just finished your degree? Medical coding is a job-oriented course with a clear certification path and placement support." },
    { icon: Briefcase, title: "Working Professionals & Hospital Staff", text: "Already working in healthcare or any other field? Move into a stable, desk-based career in revenue cycle management (RCM)." },
    { icon: Plane, title: "Gulf Returnees & NRKs", text: "Back in Kerala from abroad? Medical coding is an internationally recognised skill that lets you build a stable career from home, with opportunities in India and worldwide." },
    { icon: RefreshCw, title: "Women Restarting Their Careers", text: "Coming back after a break? Medical coding gives you a structured, learnable path back into professional work." },
  ];

  const topics = [
    "Medical Terminology",
    "Anatomy Basics",
    "Coding Concepts",
    "Healthcare Documentation",
    "Coding Guidelines",
    "ICD-10-CM Diagnosis Coding",
    "CPT Procedure Coding",
    "HCPCS Level II & Modifiers",
    "Medical Billing & Revenue Cycle Management (RCM)",
    "Live Chart Practice with Real Case Studies",
    "CPC Exam Preparation & Mock Tests",
  ];

  return (
    <LuxSection tone="light">
      <LuxHead
        eyebrow="Eligibility"
        title="Who Can Join Medical Coding Training in"
        accent="Kochi?"
        intro="Graduates from any stream, including arts, science and commerce, can build a rewarding career in medical coding. No previous healthcare experience is required, because our medical coding course in Kochi teaches everything from the basics, including anatomy and medical terminology. Students from across Kochi, Ernakulam and Kerala join us from these backgrounds:"
      />
      <div className="kochi-audience">
        <LuxValues items={audiences} />
      </div>
      <div style={{ marginTop: 44, textAlign: "center" }}>
        <p style={{ fontWeight: 600, fontSize: 17, marginBottom: 18, color: "#0b2239" }}>
          Our step-by-step medical coding training in Kochi covers:
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
          {topics.map((topic) => (
            <span
              key={topic}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 999,
                background: "#f6f9fc",
                border: "1px solid #e8eef4",
                color: "#0b2239",
                fontSize: 14.5,
                fontWeight: 600,
              }}
            >
              <BookOpen size={16} color="#097d8a" /> {topic}
            </span>
          ))}
        </div>
      </div>
    </LuxSection>
  );
};

export default KochiChoice;
