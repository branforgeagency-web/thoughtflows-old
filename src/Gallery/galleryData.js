// Gallery content for /gallery.
// Dynamic photographic archive covering:
// 1. Campus Infrastructure & Facilities
// 2. Practical Workshops & CPC Training Batches
// 3. Medical Coding Seminars & Industry Masterclasses
// 4. Cultural Events, Functions & Milestone Celebrations

import { BRANCH_INTERIOR_PHOTOS, BRANCH_INTERIOR_NAMES } from "../Branches/common/branchInteriorPhotos";

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "saravanampatti", label: "Saravanampatti (SVM)" },
  { id: "gandhipuram", label: "Gandhipuram (GVM)" },
  { id: "hopes", label: "Hopes" },
  { id: "ameerpet", label: "Ameerpet" },
  { id: "dilsukhnagar", label: "Dilsukhnagar" },
  { id: "kochi", label: "Kochi" },
  { id: "trivandrum", label: "Trivandrum" },
  { id: "pune", label: "Pune" },
  { id: "workshops", label: "Workshops & Training" },
  { id: "seminars", label: "Seminars & Masterclasses" },
  { id: "events", label: "Events & Functions" },
];

export const galleryCollections = [
  {
    id: "campuses",
    categoryId: "all",
    title: "Campuses & Facilities",
    tagline: "Coimbatore, Hyderabad, Kochi & Pune",
    description: "Explore our operational training labs, smart batch halls, and breakout lounges across Coimbatore, Hyderabad, Kochi and Pune.",
    badge: "Infrastructure",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "workshops",
    categoryId: "workshops",
    title: "Workshops & Training",
    tagline: "Hands-on Clinical Coding",
    description: "Intensive ICD-10-CM, CPT codebook drills, live chart auditing, and CPC exam preparation batches.",
    badge: "Live Training",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "seminars",
    categoryId: "seminars",
    title: "Seminars & Masterclasses",
    tagline: "Industry Expert Summits",
    description: "Clinical organ systems seminars, AAPC updates, healthcare compliance, and expert guest lectures.",
    badge: "Knowledge Hub",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "events",
    categoryId: "events",
    title: "Events & Celebrations",
    tagline: "Campus Life & Milestones",
    description: "Festivals, student celebrations, annual day events, placement honor ceremonies, and alumni meetups.",
    badge: "Campus Life",
    color: "from-purple-500 to-pink-600",
  },
];

export const galleryItems = [
  // =========================================================================
  // Saravanampatti (SVM) Flagship Campus
  // =========================================================================
  {
    id: "svm-clinical-anatomy-session",
    category: "saravanampatti",
    tags: ["seminars", "workshops"],
    badge: "Clinical Seminar",
    location: "Saravanampatti",
    src: "images/Interiors/svm/svm-photo-08.jpg",
    title: "Clinical Chart Abstraction Seminar – Saravanampatti",
    caption: "Faculty-led interactive medical training seminar displaying clinical anatomy and organ system chart abstraction.",
    featured: true,
  },
  {
    id: "svm-batch-classroom-students",
    category: "saravanampatti",
    tags: ["workshops"],
    badge: "CPC Workshop",
    location: "Saravanampatti",
    src: "images/Interiors/svm/svm-photo-06.jpg",
    title: "CPC Batch Classroom in Session – Saravanampatti",
    caption: "Students engaged in hands-on medical chart coding with ICD-10-CM and CPT codebooks in a brightly lit classroom.",
    featured: true,
  },
  {
    id: "svm-founders-floor-workstations",
    category: "saravanampatti",
    tags: ["workshops", "campus"],
    badge: "Academic Floor",
    location: "Saravanampatti",
    src: "images/Interiors/svm/svm-photo-03.jpg",
    title: "Open Academic Floor & Study Hub – Saravanampatti",
    caption: "Bright study workstation counters under lush green vines, with Adiyogi wall mural and direct access to Founder's Desk.",
    featured: true,
  },
  {
    id: "svm-adiyogi-conference-room",
    category: "saravanampatti",
    tags: ["seminars", "campus"],
    badge: "Conference Suite",
    location: "Saravanampatti",
    src: "images/Interiors/svm/svm-photo-02.jpg",
    title: "Adiyogi Glass-Suite Conference Room – Saravanampatti",
    caption: "Vibrant yellow conference hall with square geometric overhead LED lighting and Coimbatore Adiyogi glass etching.",
  },
  {
    id: "svm-reception-welcome-lobby",
    category: "saravanampatti",
    tags: ["campus"],
    badge: "Welcome Lobby",
    location: "Saravanampatti",
    src: "images/Interiors/svm/svm-photo-04.jpg",
    title: "Admissions Reception Lounge – Saravanampatti",
    caption: "Sunlit welcome lobby with fluted turquoise reception counter, cheerful yellow walls, and student counseling area.",
  },
  {
    id: "svm-executive-directors-office",
    category: "saravanampatti",
    tags: ["campus"],
    badge: "Leadership Suite",
    location: "Saravanampatti",
    src: "images/Interiors/svm/svm-photo-07.jpg",
    title: "Director's Chamber & Executive Office – Saravanampatti",
    caption: "Bright executive counseling suite with rich timber paneling, executive workstation, and lucky bamboo plant.",
  },
  {
    id: "svm-reception-shrine",
    category: "saravanampatti",
    tags: ["events", "campus"],
    badge: "Campus Tradition",
    location: "Saravanampatti",
    src: "images/Interiors/svm/svm-photo-05.jpg",
    title: "Faculty-Led Batch Session – Saravanampatti",
    caption: "Trainer-led medical coding session in the teal classroom with projector screen and motivational walls.",
  },

  // =========================================================================
  // Gandhipuram (GVM) Campus
  // =========================================================================
  {
    id: "gvm-workstation-pods-active",
    category: "gandhipuram",
    tags: ["workshops"],
    badge: "Live Training Lab",
    location: "Gandhipuram",
    src: "images/Interiors/gvm/gvm-photo-01.jpg",
    title: "Collaborative Workstation Pods in Session – Gandhipuram",
    caption: "Students and team members working on live medical chart abstraction in custom curved privacy pods under hanging wisteria.",
    featured: true,
  },
  {
    id: "gvm-workstation-hall-perspective",
    category: "gandhipuram",
    tags: ["campus", "workshops"],
    badge: "Workstation Hub",
    location: "Gandhipuram",
    src: "images/Interiors/gvm/gvm-photo-06.jpg",
    title: "Spacious Coding Workstation Gallery – Gandhipuram",
    caption: "Bright, airy overview of collaborative pod workstations illuminated by modern drop pendants and floral ceiling canopies.",
    featured: true,
  },
  {
    id: "gvm-pergola-study-cubicles",
    category: "gandhipuram",
    tags: ["workshops", "campus"],
    badge: "Practice Pods",
    location: "Gandhipuram",
    src: "images/Interiors/gvm/gvm-photo-02.jpg",
    title: "Workstation Pods & Floral Canopy – Gandhipuram",
    caption: "Curved privacy pods for live chart abstraction under a yellow and white hanging floral canopy.",
    featured: true,
  },
  {
    id: "gvm-classroom-perspective",
    category: "gandhipuram",
    tags: ["campus"],
    badge: "Heritage Hall",
    location: "Gandhipuram",
    src: "images/Interiors/gvm/gvm-photo-07.jpg",
    title: "Heritage Art Glass Partition & Pooja Niche – Gandhipuram",
    caption: "Etched glass partition with Adiyogi and Coimbatore heritage art around an illuminated pooja niche.",
  },
  {
    id: "gvm-reception-corridor",
    category: "gandhipuram",
    tags: ["events", "campus"],
    badge: "Welcome Lobby",
    location: "Gandhipuram",
    src: "images/Interiors/gvm/gvm-photo-05.jpg",
    title: "Entrance Lobby & Sacred Pooja Niche – Gandhipuram",
    caption: "Bright reception corridor featuring an illuminated pooja niche and vibrant linear slat ceiling lighting.",
  },
  {
    id: "gvm-bunker-lounge",
    category: "gandhipuram",
    tags: ["events", "campus"],
    badge: "Student Cafe",
    location: "Gandhipuram",
    src: "images/Interiors/gvm/gvm-photo-04.jpg",
    title: "The Bunker Room Breakout Cafe – Gandhipuram",
    caption: "Cheerful student breakout lounge with geometric honeycomb mirrors, flower arrangements, and warm timber counter.",
  },

  // =========================================================================
  // Hopes Campus
  // =========================================================================
  {
    id: "hopes-reception-wave-ceiling",
    category: "hopes",
    tags: ["campus"],
    badge: "Flagship Foyer",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-06.jpg",
    title: "Signature Reception & Wave Acoustic Ceiling – Hopes",
    caption: "Iconic reception hall featuring undulating emerald-wave ceiling lighting, 3D ThoughtFlows insignia, and international time zone clocks.",
    featured: true,
  },
  {
    id: "hopes-corporate-boardroom-culture",
    category: "hopes",
    tags: ["seminars"],
    badge: "Executive Suite",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-02.jpg",
    title: "Executive Boardroom & Culture Wall – Hopes",
    caption: "Bright corporate conference suite with sleek oval conference table, display screen, and 'Put Students First' values wall.",
    featured: true,
  },
  {
    id: "hopes-creative-batch-classroom",
    category: "hopes",
    tags: ["workshops"],
    badge: "Creative Studio",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-01.jpg",
    title: "Creative Batch Studio & Lattice Ceiling – Hopes",
    caption: "Sunlit smart batch hall with wood-carved fretwork ceiling panel, interactive projection, and colorful student wall mural.",
    featured: true,
  },
  {
    id: "hopes-smart-classroom",
    category: "hopes",
    tags: ["workshops", "campus"],
    badge: "Batch Training",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-05.jpg",
    title: "Cherry Blossom Coding Floor in Session – Hopes",
    caption: "Students coding at partitioned workstations beneath the signature pink cherry blossom canopy.",
  },
  {
    id: "hopes-classroom-podium-view",
    category: "hopes",
    tags: ["seminars", "workshops"],
    badge: "Masterclass Stage",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-07.jpg",
    title: "Arched Corridor & Glass Cabins – Hopes",
    caption: "Bright corridor with arched openings, glass-walled cabins and illuminated planter niches.",
  },
  {
    id: "hopes-cafeteria-pantry-lounge",
    category: "hopes",
    tags: ["events", "campus"],
    badge: "Dining & Social",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-08.jpg",
    title: "Student Dining & Refreshment Cafe – Hopes",
    caption: "Bright dining breakout lounge with marble high-top bar, golden hammered teardrop pendants, and modern snack bar.",
  },
  {
    id: "hopes-director-executive-office",
    category: "hopes",
    tags: ["campus"],
    badge: "Director's Office",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-09.jpg",
    title: "Branch Director's Chamber & Executive Office – Hopes",
    caption: "Well-lit executive counseling office with slatted timber ceiling, monstera planter divider, and executive desk suite.",
  },
  {
    id: "hopes-cherry-blossom-workstations",
    category: "hopes",
    tags: ["workshops", "campus"],
    badge: "Coding Lab",
    location: "Hopes",
    src: "images/Interiors/hopes/hopes-photo-04.jpg",
    title: "Cherry Blossom Workstation Hub – Hopes",
    caption: "Signature open-plan workstation hall beneath a pink cherry blossom floral canopy with bright, pleasant illumination.",
  },

  // =========================================================================
  // Ameerpet & Dilsukhnagar (Hyderabad), Kochi and Pune campuses
  // (photo list lives in src/Branches/common/branchInteriorPhotos.js)
  // =========================================================================
  ...["ameerpet", "dilsukhnagar", "kochi", "pune", "trivandrum"].flatMap((branch) =>
    BRANCH_INTERIOR_PHOTOS[branch].map((photo) => ({
      id: photo.id,
      category: branch,
      tags: photo.tags,
      badge: photo.tag,
      location: BRANCH_INTERIOR_NAMES[branch],
      src: photo.src,
      title: `${photo.title} – ${BRANCH_INTERIOR_NAMES[branch]}`,
      caption: photo.caption,
      featured: photo.featured,
    }))
  ),
];

export const galleryStats = [
  { value: "7", label: "Campuses Pictured" },
  { value: "100+", label: "Hands-on Workshops" },
  { value: "50+", label: "Seminars & Events" },
  { value: "25,000+", label: "Certified Coders" },
];
