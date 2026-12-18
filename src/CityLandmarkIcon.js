import React from "react";

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: { flexShrink: 0 },
  "aria-hidden": true,
};

export function CityLandmarkIcon({ path }) {
  switch (path) {
    // Coimbatore - Hopes (Hills & Sun)
    case "/medical-coding-classes-hopes-coimbatore":
      return (
        <svg {...iconProps} stroke="#0ea5e9">
          <circle cx="17" cy="6" r="2.5" fill="#bae6fd" />
          <path d="M2 19l6-8 4 5 3-4 7 7H2z" fill="#e0f2fe" />
        </svg>
      );

    // Coimbatore - Saravanampatti (IT Hub Towers)
    case "/medical-coding-institute-saravanampatti-coimbatore":
      return (
        <svg {...iconProps} stroke="#097D8A">
          <rect x="3" y="8" width="7" height="13" rx="1" fill="#ccfbf1" />
          <rect x="12" y="3" width="9" height="18" rx="1" fill="#99f6e4" />
          <path d="M6 12h1M6 15h1M15 7h3M15 11h3M15 15h3" />
        </svg>
      );

    // Coimbatore - Gandhipuram (City Clock Tower)
    case "/medical-coding-course-gandhipuram-coimbatore":
      return (
        <svg {...iconProps} stroke="#6366f1">
          <path d="M8 21V9l4-5 4 5v12H8z" fill="#e0e7ff" />
          <circle cx="12" cy="11" r="2" fill="#ffffff" />
          <path d="M5 21h14" />
        </svg>
      );

    // Kerala - Kochi (Chinese Fishing Nets & Backwaters)
    case "/Medical-Coding-Academy-Kochi":
      return (
        <svg {...iconProps} stroke="#0284c7">
          <path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
          <path d="M5 16L13 5l6 7-8 4H5z" fill="#bae6fd" />
          <path d="M13 5v11" />
        </svg>
      );

    // Kerala - Thiruvananthapuram (Temple Gopuram & Palm)
    case "/Advanced-Medical-Coding-Tiruvandrum":
      return (
        <svg {...iconProps} stroke="#10b981">
          <path d="M7 20l2-12h6l2 12H7z" fill="#d1fae5" />
          <path d="M9 8l3-4 3 4M8 12h8M7.5 16h9" />
        </svg>
      );

    // Hyderabad - Ameerpet (Charminar)
    case "/Trusted-Medical-Coding-Ameerpet":
      return (
        <svg {...iconProps} stroke="#f59e0b">
          <path d="M5 20V7M19 20V7M8 20v-7a4 4 0 0 1 8 0v7" fill="#fef3c7" />
          <path d="M4 7h16M5 4l1 3M19 4l-1 3M9 7v3M15 7v3" />
        </svg>
      );

    // Hyderabad - Dilsukhnagar (Hussain Sagar & Metro Arch)
    case "/Professional-Medical-Coding-Dilsukhnagar":
      return (
        <svg {...iconProps} stroke="#ec4899">
          <path d="M3 18c2-1 4-1 6 0s4 1 6 0 4-1 6 0" />
          <path d="M12 4a3 3 0 0 1 3 3c0 2-1 3-1 5h-4c0-2-1-3-1-5a3 3 0 0 1 3-3z" fill="#fce7f3" />
          <path d="M8 15h8" />
        </svg>
      );

    // Maharashtra - Pune (Shaniwar Wada Fort)
    case "/medical-coding-course-pune":
      return (
        <svg {...iconProps} stroke="#ef4444">
          <path d="M4 20V8h3v3h3V8h4v3h3V8h3v12H4z" fill="#fee2e2" />
          <path d="M10 20v-5a2 2 0 0 1 4 0v5" fill="#ffffff" />
        </svg>
      );

    // Maharashtra - Kolhapur (Heritage Arch & Temple)
    case "/Medical-Coding-Training-Kolhapur":
      return (
        <svg {...iconProps} stroke="#d97706">
          <path d="M6 20V10l6-6 6 6v10H6z" fill="#fef3c7" />
          <path d="M10 20v-4a2 2 0 0 1 4 0v4M12 2v2" />
        </svg>
      );

    // Tirupathi (Seven Hills & Temple)
    case "/Expert-Medical-Coding-Tirupathi":
      return (
        <svg {...iconProps} stroke="#f97316">
          <path d="M2 20c3-5 6-5 9 0M11 20c3-6 7-6 11 0" fill="#ffedd5" />
          <path d="M10 14V8l2-3 2 3v6" fill="#fed7aa" />
        </svg>
      );

    // Trichy (Rockfort Hill Temple)
    case "/Career-Focused-Medical-Coding-Trichy":
      return (
        <svg {...iconProps} stroke="#8b5cf6">
          <path d="M3 20c2-7 5-10 9-10s7 3 9 10H3z" fill="#ede9fe" />
          <path d="M10 10V6h4v4M12 4v2" />
        </svg>
      );

    // Salem (Hills & Steel/Mango City)
    case "/Future-Ready-Medical-Coding-Salem":
      return (
        <svg {...iconProps} stroke="#14b8a6">
          <path d="M2 19l5-7 4 4 4-6 7 9H2z" fill="#ccfbf1" />
          <circle cx="17" cy="6" r="2" fill="#99f6e4" />
        </svg>
      );

    // Theni (Western Ghats & Waterfall)
    case "/medical-coding-course-theni":
      return (
        <svg {...iconProps} stroke="#059669">
          <path d="M3 19l6-11 5 7 3-4 4 8H3z" fill="#d1fae5" />
          <path d="M11 11v8M13 13v6" stroke="#38bdf8" />
        </svg>
      );

    // Vizag (RK Beach Waves & Lighthouse)
    case "/Innovative-Medical-Coding-Vizag":
      return (
        <svg {...iconProps} stroke="#2563eb">
          <path d="M9 18l1.5-11h3L15 18H9z" fill="#dbeafe" />
          <path d="M10 7h4M12 3v2M3 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        </svg>
      );

    default:
      return (
        <svg {...iconProps} stroke="#097D8A">
          <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" fill="#e6f7f9" />
          <circle cx="12" cy="11" r="2" fill="#ffffff" />
        </svg>
      );
  }
}
