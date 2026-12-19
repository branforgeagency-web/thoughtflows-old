import { mediaUrl } from "../config/media";

/**
 * Structured course catalog for the Courses Mega Menu and mobile accordion.
 * Preserves all existing categories, course labels, full names (where available),
 * and exact existing application routes.
 */
export const COURSES_MENU_DATA = [
  {
    id: "aapc",
    label: "AAPC",
    description: "Globally recognized outpatient, inpatient & auditing credentials",
    badge: "11 Programs",
    featuredImage: mediaUrl("images/cpc.png"),
    courses: [
      { label: "CPC", fullName: "Certified Professional Coder", path: "/cpc" },
      { label: "CIC", fullName: "Certified Inpatient Coder", path: "/cic" },
      { label: "COC", fullName: "Certified Outpatient Coder", path: "/coc" },
      { label: "CPMA", fullName: "Certified Professional Medical Auditor", path: "/cpma" },
      { label: "CRC", fullName: "Certified Risk Adjustment Coder", path: "/crc" },
      { label: "CPB", fullName: "Certified Professional Biller", path: "/cpb" },
      { label: "CEDC", fullName: "Certified Emergency Department Coder", path: "/cedc" },
      { label: "CEMC", fullName: "Certified Evaluation and Management Coder", path: "/cemc" },
      { label: "CDEO", fullName: "Certified Documentation Expert — Outpatient", path: "/cdeo" },
      { label: "CDEI", fullName: "Certified Documentation Expert — Inpatient", path: "/cdei" },
      { label: "CPPM", fullName: "Certified Physician Practice Manager", path: "/cppm" },
    ],
  },
  {
    id: "specialty",
    label: "SPECIALTY TRAINING",
    shortLabel: "Specialty Training",
    description: "Focused clinical specialties, DRG, CDI & global RCM tracks",
    badge: "13 Programs",
    featuredImage: mediaUrl("images/surgery.png"),
    courses: [
      { label: "SURGERY", fullName: "Surgery Department", path: "/surgery" },
      { label: "ED", fullName: "Emergency Department", path: "/ed" },
      { label: "EM", fullName: "Evaluation and Management", path: "/em" },
      { label: "RADIOLOGY", fullName: "Radiology Department", path: "/radiology" },
      { label: "ANESTHESIA", fullName: "Anesthesia Department", path: "/anesesthesia" },
      { label: "IP DRG", path: "/ip-drg" },
      { label: "HCC", fullName: "Hierarchical Condition Category", path: "/hcc" },
      { label: "IVR", fullName: "Interventional Radiology", path: "/ivr" },
      { label: "CDI", fullName: "Clinical Documentation Improvement", path: "/cdi" },
      { label: "RCM", fullName: "Revenue Cycle Management", path: "/revenue-cycle-management-course" },
      { label: "RCM (Saudi Arabia)", fullName: "RCM Training in Saudi Arabia", path: "/rcm-training-in-saudi-arabia" },
      { label: "CIRCC", path: "/circc" },
      { label: "CHC-B", fullName: "Certified Hospital Coder – Brazil", path: "/chcb" },
    ],
  },
  {
    id: "ahima",
    label: "AHIMA",
    description: "Hospital-based coding & health information management",
    badge: "4 Programs",
    featuredImage: mediaUrl("images/cic.png"),
    courses: [
      { label: "CCS", fullName: "Certified Coding Specialist", path: "/ccs" },
      { label: "CCS-P", fullName: "Certified Coding Specialist – Physician-based", path: "/ccs-p" },
      { label: "RHIA", fullName: "Registered Health Information Administrator", path: "/rhia" },
      { label: "RHIT", fullName: "Registered Health Information Technician", path: "/rhit" },
    ],
  },
  {
    id: "himaa",
    label: "HIMAA",
    description: "Australian clinical coding & health information standards",
    badge: "2 Programs",
    featuredImage: mediaUrl("images/radio.png"),
    courses: [
      { label: "CCC", path: "/ccc" },
      { label: "HIM", fullName: "Healthcare Information Management", path: "/him" },
    ],
  },
];

export const FEATURED_PROGRAM_IMAGE = mediaUrl("images/cpc.png");
