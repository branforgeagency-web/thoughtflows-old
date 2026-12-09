import React from "react";
import { Award, FileText, ClipboardCheck, Timer, Users, Globe2, Building2 } from "lucide-react";
import { mediaUrl } from "../../config/media";
import { LuxSection, LuxSplit, LuxHead, LuxValues } from "../common/LuxSections";

function KochiCore() {
  const stats = [
    { value: "35,000+", label: "Students Certified" },
    { value: "30,000+", label: "Students Placed" },
    { value: "14", label: "Branches Across India" },
  ];

  const features = [
    { icon: Award, title: "Certified Expert Trainers", text: "Learn from AAPC-certified trainers with CPC and CPMA credentials and 10+ years of experience in medical coding and auditing, who teach you exactly what employers expect." },
    { icon: FileText, title: "Live Chart Coding Support", text: "Practise on real medical charts with trainer guidance, so you build the speed and accuracy needed for real coding jobs." },
    { icon: ClipboardCheck, title: "Complete CPC Exam Preparation", text: "Structured CPC exam coaching that covers every section of the exam, with tips and strategies to help you clear it with confidence." },
    { icon: Timer, title: "Mock Exams", text: "Regular mock exams under real exam conditions to test your readiness and improve your score before the actual CPC exam." },
    { icon: Users, title: "Dedicated HR Support", text: "Our HR team guides you with resume building, interview preparation and career counselling, so you're confident when facing recruiters." },
    { icon: Globe2, title: "Placement Support in India & Worldwide", text: "With 30,000+ students already placed, we connect you with healthcare and RCM companies in Kochi, across Kerala, India and worldwide." },
    { icon: Building2, title: "Trusted Across 14 Branches", text: "Study at a national academy with 14 branches across India, now serving students in Kochi and throughout Kerala." },
  ];

  const journeySteps = [
    "Attend a Free Career Guidance Session",
    "Enrol in the Training Program",
    "Learn Medical Coding Fundamentals",
    "Practise Real Coding Scenarios",
    "Prepare for CPC Certification",
    "Attend Interview Preparation Sessions",
    "Access Placement Support",
  ];

  return (
    <>
      <LuxSection tone="tint">
        <LuxHead
          eyebrow="Why ThoughtFlows"
          title="Why Students Choose ThoughtFlows as Their Medical Coding Institute in"
          accent="Kochi"
          intro="ThoughtFlows has trained and certified over 35,000 students in medical coding and placed over 30,000 of them. We have 14 branches across India, and through our Kochi branch, we bring the same proven training and placement system to students across Ernakulam and Kerala."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            maxWidth: 860,
            margin: "0 auto 40px",
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                textAlign: "center",
                padding: "24px 16px",
                borderRadius: 18,
                background: "#ffffff",
                border: "1px solid #e8eef4",
                boxShadow: "0 12px 26px -22px rgba(11, 34, 57, 0.35)",
              }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: "#097d8a", lineHeight: 1.1 }}>
                {s.value}
              </div>
              <div style={{ marginTop: 8, fontSize: 15, fontWeight: 600, color: "#0b2239" }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="kochi-why">
          <LuxValues items={features} />
        </div>
      </LuxSection>

      <LuxSection tone="light">
        <LuxSplit
          image={mediaUrl("images/Interiors/kochi/kochi-photo-02.jpg")}
          imageAlt="Practice lab at ThoughtFlows Kochi"
          eyebrow="Step by Step"
          title="Your Medical Coding Journey at"
          accent="ThoughtFlows Kochi"
        >
          <p>
            From your first counselling session to your first job offer, every step is planned to get you certified and hired faster.
          </p>
          <ol style={{ listStyle: "none", padding: 0, margin: "24px 0 0", display: "grid", gap: 12 }}>
            {journeySteps.map((step, index) => (
              <li
                key={step}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 16px",
                  borderRadius: 14,
                  background: "#f6f9fc",
                  border: "1px solid #e8eef4",
                  fontSize: 15.5,
                  fontWeight: 600,
                  color: "#0b2239",
                }}
              >
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: "#097d8a",
                    color: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13.5,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </LuxSplit>
      </LuxSection>
    </>
  );
}

export default KochiCore;
