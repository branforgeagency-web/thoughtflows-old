import React, { useState } from "react";
import { Link } from "react-router-dom";
import { mediaUrl } from "../config/media";
import "./BlogBanner.css";

/**
 * Blog page banner: a row of coloured glass doors, like the study pods in our
 * Ameerpet branch. Each door is a topic; opening one shows a real ThoughtFlows
 * room and the articles on that topic.
 */
const DOORS = [
  {
    id: "start",
    name: "New to coding",
    glass: "#FFC400",
    room: "ameerpet/ameerpet-interior-06.jpg",
    focus: "62% 50%",
    links: [
      ["What is medical coding?", "/blog/what-is-medical-coding-complete-guide-for-beginners-thoughtflows"],
      ["Why it is the backbone of healthcare", "/blog/why-medical-coding-is-the-backbone-of-the-healthcare-industry"],
      ["What a medical coder does", "/blog/the-role-of-medical-coders-in-modern-healthcare-essential-insights"],
    ],
  },
  {
    id: "cpc",
    name: "CPC exam",
    glass: "#1E9BE8",
    room: "hopes/hopes-photo-01.jpg",
    focus: "50% 60%",
    links: [
      ["How to prepare for the CPC exam", "/blog/how-to-prepare-for-the-cpc-exam-expert-tips-and-strategies-for-success"],
      ["Five coding mistakes to avoid", "/blog/top-5-medical-coding-mistakes-and-how-to-avoid-them-for-a-successful-career"],
      ["AAPC CEUs and renewal", "/blog/aapc-ceus"],
    ],
  },
  {
    id: "ai",
    name: "AI in coding",
    glass: "#E0218A",
    room: "hopes/hopes-photo-04.jpg",
    focus: "56% 40%",
    links: [
      ["AI in medical coding for beginners", "/blog/artificial-intelligence-in-medical-coding-a-beginners-guide"],
      ["Certified AI coder: the new interview", "/blog/certified-ai-medical-coder"],
    ],
  },
  {
    id: "icd",
    name: "ICD-10 updates",
    glass: "#6CC024",
    room: "ameerpet/ameerpet-interior-01.jpg",
    focus: "30% 50%",
    links: [
      ["FY 2027 ICD-10-CM updates", "/blog/fy-2027-icd-10-cm-updates"],
      ["ICD-10-CM changes explained", "/blog/exploring-icd10cm-key-changes-you-need-to-know-for-accurate-medical-coding"],
    ],
  },
  {
    id: "career",
    name: "Courses and jobs",
    glass: "#FF6A13",
    room: "pune/pune-interior-07.jpg",
    focus: "55% 60%",
    links: [
      ["Best course in India: fees and duration", "/blog/best-medical-coding-course-in-india"],
      ["Medical coding course in Tamil Nadu", "/blog/medical-coding-course-in-tamilnadu"],
      ["Coding companies in Bangalore", "/blog/medical-coding-companies-in-bangalore"],
      ["Medical coding career path", "/blog/medical-coding-career-path-opportunities-and-growth-in-healthcare"],
    ],
  },
];

export default function BlogBanner() {
  const [open, setOpen] = useState("ai");

  return (
    <header className="blog-doors">
      <div className="blog-doors__head">
        <h1 className="blog-doors__title">Step inside medical coding</h1>
        <p className="blog-doors__lead">
          The ThoughtFlows blog covers courses, the CPC exam, ICD-10-CM updates, AI and careers.
          Open a door to find your topic, or{" "}
          <a href="#blog-articles">see all articles</a>.
        </p>
      </div>

      <div className="blog-doors__row">
        {DOORS.map((door) => {
          const isOpen = door.id === open;
          return (
            <section
              key={door.id}
              className={`blog-door${isOpen ? " is-open" : ""}`}
              style={{ "--glass": door.glass }}
            >
              <img
                className="blog-door__photo"
                src={mediaUrl(`images/Interiors/${door.room}`)}
                alt=""
                style={{ objectPosition: door.focus }}
              />
              <span className="blog-door__glass" aria-hidden="true" />
              <span className="blog-door__handle" aria-hidden="true" />
              <h2 className="blog-door__heading">
                <button
                  type="button"
                  className="blog-door__btn"
                  aria-expanded={isOpen}
                  aria-controls={`blog-door-${door.id}`}
                  onClick={() => setOpen(door.id)}
                >
                  <span className="blog-door__name">{door.name}</span>
                </button>
              </h2>
              <ul id={`blog-door-${door.id}`} className="blog-door__links">
                {door.links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </header>
  );
}
