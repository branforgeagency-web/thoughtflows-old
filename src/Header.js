import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Stethoscope,
  Building2,
  Activity,
  ShieldCheck,
  HeartPulse,
  Receipt,
  Siren,
  ClipboardList,
  FileCheck2,
  FileSpreadsheet,
  Briefcase,
  Scissors,
  Zap,
  UserCheck,
  Scan,
  Syringe,
  Layers,
  TrendingUp,
  Crosshair,
  FileText,
  CircleDollarSign,
  Globe,
  Heart,
  Award,
  BadgeCheck,
  ClipboardCheck,
  Database,
  Laptop,
  BookOpen,
  FolderKanban,
  ChevronRight,
} from "lucide-react";
import "./App.css";
import SideMenuBar from "./Home/SideMenuBar";
import { CityLandmarkIcon } from "./CityLandmarkIcon";
import { mediaUrl } from './config/media';
const logo = mediaUrl("images/image2.png"); // Original logo (restored)
// import logo from "./images/ThoughtFlow Christmas Version 4 Revised Collection.png"; // Christmas logo (temporarily removed)

const courseIconMap = {
  "/cpc": { Icon: Stethoscope, color: "#06b6d4" },
  "/cic": { Icon: Building2, color: "#0ea5e9" },
  "/coc": { Icon: Activity, color: "#14b8a6" },
  "/cpma": { Icon: ShieldCheck, color: "#6366f1" },
  "/crc": { Icon: HeartPulse, color: "#ec4899" },
  "/cpb": { Icon: Receipt, color: "#f59e0b" },
  "/cedc": { Icon: Siren, color: "#ef4444" },
  "/cemc": { Icon: ClipboardList, color: "#8b5cf6" },
  "/cdeo": { Icon: FileCheck2, color: "#10b981" },
  "/cdei": { Icon: FileSpreadsheet, color: "#3b82f6" },
  "/cppm": { Icon: Briefcase, color: "#0284c7" },
  "/surgery": { Icon: Scissors, color: "#ef4444" },
  "/ed": { Icon: Zap, color: "#f97316" },
  "/em": { Icon: UserCheck, color: "#06b6d4" },
  "/radiology": { Icon: Scan, color: "#6366f1" },
  "/anesesthesia": { Icon: Syringe, color: "#14b8a6" },
  "/ip-drg": { Icon: Layers, color: "#3b82f6" },
  "/hcc": { Icon: TrendingUp, color: "#10b981" },
  "/ivr": { Icon: Crosshair, color: "#8b5cf6" },
  "/cdi": { Icon: FileText, color: "#0ea5e9" },
  "/revenue-cycle-management-course": { Icon: CircleDollarSign, color: "#f59e0b" },
  "/rcm-training-in-saudi-arabia": { Icon: Globe, color: "#097D8A" },
  "/circc": { Icon: Heart, color: "#e11d48" },
  "/chcb": { Icon: Award, color: "#d97706" },
  "/ccs": { Icon: BadgeCheck, color: "#6366f1" },
  "/ccs-p": { Icon: ClipboardCheck, color: "#8b5cf6" },
  "/rhia": { Icon: Database, color: "#4f46e5" },
  "/rhit": { Icon: Laptop, color: "#7c3aed" },
  "/ccc": { Icon: BookOpen, color: "#10b981" },
  "/him": { Icon: FolderKanban, color: "#059669" },
};

const DropdownMenu = ({ isBranchPage }) => {
  const location = useLocation();
  const branchGroups = [
    {
      label: "COIMBATORE",
      hubPath: "/medical-coding-training-coimbatore",
      items: [
        { name: "Hopes", path: "/medical-coding-classes-hopes-coimbatore" },
        { name: "Saravanampatti", path: "/medical-coding-institute-saravanampatti-coimbatore" },
        { name: "Gandhipuram", path: "/medical-coding-course-gandhipuram-coimbatore" },
      ],
    },
    {
      label: "KERALA",
      hubPath: "/kerala",
      items: [
        { name: "Kochi", path: "/Medical-Coding-Academy-Kochi" },
        { name: "Thiruvananthapuram", path: "/Advanced-Medical-Coding-Tiruvandrum" },
      ],
    },
    {
      label: "HYDERABAD",
      hubPath: "/hyderabad",
      items: [
        { name: "Ameerpet", path: "/Trusted-Medical-Coding-Ameerpet" },
        { name: "Dilsukhnagar", path: "/Professional-Medical-Coding-Dilsukhnagar" },
      ],
    },
    {
      label: "MAHARASHTRA",
      hubPath: "/maharashtra",
      items: [
        { name: "Pune", path: "/medical-coding-course-pune" },
        { name: "Kolhapur", path: "/Medical-Coding-Training-Kolhapur" },
      ],
    },
    {
      label: "OTHER LOCATIONS",
      items: [
        { name: "Tirupati", path: "/Expert-Medical-Coding-Tirupathi" },
        { name: "Trichy", path: "/Career-Focused-Medical-Coding-Trichy" },
        { name: "Salem", path: "/Future-Ready-Medical-Coding-Salem" },
        { name: "Theni", path: "/medical-coding-course-theni" },
        { name: "Vizag", path: "/Innovative-Medical-Coding-Vizag" },
      ],
    },
  ];

  const [openMainMenu, setOpenMainMenu] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState("Coimbatore");
  const closeTimerRef = React.useRef(null);

  const regionCatalog = [
    {
      id: "Coimbatore",
      label: "Coimbatore",
      state: "Tamil Nadu",
      hubPath: "/medical-coding-training-coimbatore",
      branches: [
        { name: "Hopes", note: "College Road · Flagship Campus", path: "/medical-coding-classes-hopes-coimbatore" },
        { name: "Saravanampatti", note: "IT Corridor · Tech Park Proximity", path: "/medical-coding-institute-saravanampatti-coimbatore" },
        { name: "Gandhipuram", note: "City Centre · Central Bus Stand Access", path: "/medical-coding-course-gandhipuram-coimbatore" },
      ],
    },
    {
      id: "Kerala",
      label: "Kerala",
      state: "Kerala",
      hubPath: "/kerala",
      branches: [
        { name: "Kochi", note: "Ernakulam · Metro & Rail Access", path: "/Medical-Coding-Academy-Kochi" },
        { name: "Thiruvananthapuram", note: "Capital City · Classroom & Placement Hub", path: "/Advanced-Medical-Coding-Tiruvandrum" },
      ],
    },
    {
      id: "Hyderabad",
      label: "Hyderabad",
      state: "Telangana",
      hubPath: "/hyderabad",
      branches: [
        { name: "Ameerpet", note: "Training Hub · Metro Connectivity", path: "/Trusted-Medical-Coding-Ameerpet" },
        { name: "Dilsukhnagar", note: "South Hyderabad · Career Centre", path: "/Professional-Medical-Coding-Dilsukhnagar" },
      ],
    },
    {
      id: "Maharashtra",
      label: "Maharashtra",
      state: "Maharashtra",
      hubPath: "/maharashtra",
      branches: [
        { name: "Pune", note: "IT & Healthcare Hub · Classroom", path: "/medical-coding-course-pune" },
        { name: "Kolhapur", note: "Regional Training Centre", path: "/Medical-Coding-Training-Kolhapur" },
      ],
    },
    {
      id: "Other",
      label: "Other Cities",
      state: "TN & AP",
      branches: [
        { name: "Tirupati", note: "Andhra Pradesh Campus", path: "/Expert-Medical-Coding-Tirupathi" },
        { name: "Trichy", note: "Central Tamil Nadu Campus", path: "/Career-Focused-Medical-Coding-Trichy" },
        { name: "Salem", note: "Western Tamil Nadu Campus", path: "/Future-Ready-Medical-Coding-Salem" },
        { name: "Theni", note: "South Tamil Nadu Campus", path: "/medical-coding-course-theni" },
        { name: "Vizag", note: "Coastal Andhra Campus", path: "/Innovative-Medical-Coding-Vizag" },
      ],
    },
  ];

  const activeRegion = regionCatalog.find((r) => r.id === selectedRegion) || regionCatalog[0];

  const handleOpen = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMainMenu("Branches");
  };

  const handleCloseDelayed = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMainMenu(null);
    }, 180);
  };

  return (
    <div className="relative inline-block">
      <div
        className={`cursor-pointer md:!text-cyan-500 py-2 relative transition-all duration-300 hover:text-cyan-400 ${isBranchPage() ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
          }`}
        onMouseEnter={handleOpen}
        onMouseLeave={handleCloseDelayed}
        onClick={() => setOpenMainMenu((prev) => (prev === "Branches" ? null : "Branches"))}
      >
        Branches
        {openMainMenu === "Branches" && (
          <div
            onMouseEnter={handleOpen}
            onMouseLeave={handleCloseDelayed}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "fixed",
              top: "64px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "min(1040px, 95vw)",
              paddingTop: "12px",
              zIndex: 1000,
              cursor: "default",
            }}
          >
          <div
            style={{
              maxHeight: "calc(100vh - 96px)",
              overflowY: "auto",
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "18px",
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.16)",
              textAlign: "left",
              fontFamily: "'Inter', 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
              display: "grid",
              gridTemplateColumns: "240px minmax(0, 1fr)",
              overflow: "hidden",
            }}
          >
            {/* Left Region Selector */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                borderRight: "1px solid #e2e8f0",
                padding: "18px 14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#64748b",
                    padding: "0 10px 10px",
                  }}
                >
                  Select Region
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {regionCatalog.map((reg) => {
                    const isActive = reg.id === activeRegion.id;
                    const itemStyle = {
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      border: 0,
                      borderLeft: isActive ? "3px solid #097D8A" : "3px solid transparent",
                      backgroundColor: isActive ? "#ffffff" : "transparent",
                      boxShadow: isActive ? "0 2px 8px rgba(15, 23, 42, 0.06)" : "none",
                      cursor: "pointer",
                      textAlign: "left",
                      textDecoration: "none",
                      textTransform: "none",
                      transition: "all 0.15s ease",
                    };
                    const inner = (
                      <>
                        <div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "5px",
                              fontSize: "0.87rem",
                              fontWeight: isActive ? 700 : 600,
                              color: isActive ? "#097D8A" : "#1e293b",
                            }}
                          >
                            <span>{reg.label}</span>
                            {reg.hubPath && (
                              <ChevronRight size={13} style={{ color: isActive ? "#097D8A" : "#94a3b8" }} />
                            )}
                          </div>
                          <div style={{ fontSize: "0.7rem", color: "#64748b", marginTop: "1px" }}>
                            {reg.hubPath ? `${reg.state} · Main Page` : reg.state}
                          </div>
                        </div>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: "999px",
                            backgroundColor: isActive ? "#e6f7f9" : "#e2e8f0",
                            color: isActive ? "#097D8A" : "#475569",
                          }}
                        >
                          {reg.branches.length}
                        </span>
                      </>
                    );

                    return reg.hubPath ? (
                      <Link
                        key={reg.id}
                        to={reg.hubPath}
                        onMouseEnter={() => setSelectedRegion(reg.id)}
                        onClick={() => setOpenMainMenu(null)}
                        style={itemStyle}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <button
                        key={reg.id}
                        type="button"
                        onMouseEnter={() => setSelectedRegion(reg.id)}
                        onClick={() => setSelectedRegion(reg.id)}
                        style={itemStyle}
                      >
                        {inner}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ padding: "12px 10px 0", borderTop: "1px solid #e2e8f0", marginTop: "12px" }}>
                <Link
                  to="/contact"
                  onClick={() => setOpenMainMenu(null)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "#097D8A",
                    textDecoration: "none",
                    textTransform: "none",
                  }}
                >
                  <span>Need help choosing?</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right Active Region Branch Cards */}
            <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px" }}>
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "10px",
                    marginBottom: "14px",
                    paddingBottom: "10px",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "1rem", fontWeight: 700, color: "#0f172a" }}>
                      {activeRegion.label} Centres
                    </div>
                    <div style={{ fontSize: "0.76rem", color: "#64748b", marginTop: "2px", textTransform: "none" }}>
                      Hover a region on the left or click a campus below to explore
                    </div>
                  </div>
                  {activeRegion.hubPath && (
                    <Link
                      to={activeRegion.hubPath}
                      onClick={() => setOpenMainMenu(null)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "6px 12px",
                        borderRadius: "8px",
                        backgroundColor: "#f0fdfa",
                        border: "1px solid #99f6e4",
                        color: "#097D8A",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textDecoration: "none",
                        textTransform: "none",
                      }}
                    >
                      <span>View {activeRegion.label} Hub</span>
                      <ChevronRight size={14} />
                    </Link>
                  )}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "10px",
                  }}
                >
                  {activeRegion.branches.map((branch) => {
                    const isCurrent = location.pathname.toLowerCase() === branch.path.toLowerCase();
                    return (
                      <Link
                        key={branch.path}
                        to={branch.path}
                        onClick={() => setOpenMainMenu(null)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px 14px",
                          borderRadius: "12px",
                          backgroundColor: isCurrent ? "#f0fdfa" : "#f8fafc",
                          border: isCurrent ? "1px solid #097D8A" : "1px solid #e2e8f0",
                          textDecoration: "none",
                          textTransform: "none",
                          transition: "all 0.15s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#ffffff";
                          e.currentTarget.style.borderColor = "#097D8A";
                          e.currentTarget.style.boxShadow = "0 6px 18px rgba(9, 125, 138, 0.10)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = isCurrent ? "#f0fdfa" : "#f8fafc";
                          e.currentTarget.style.borderColor = isCurrent ? "#097D8A" : "#e2e8f0";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <span
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "11px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #e2e8f0",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <CityLandmarkIcon path={branch.path} />
                        </span>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              fontSize: "0.88rem",
                              fontWeight: 700,
                              color: isCurrent ? "#097D8A" : "#0f172a",
                              lineHeight: 1.25,
                            }}
                          >
                            {branch.name}
                          </div>
                          <div
                            style={{
                              fontSize: "0.73rem",
                              color: "#64748b",
                              marginTop: "2px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {branch.note}
                          </div>
                        </div>
                        <ChevronRight size={15} style={{ color: "#94a3b8", flexShrink: 0 }} />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  paddingTop: "12px",
                  borderTop: "1px solid #f1f5f9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "0.76rem",
                  color: "#64748b",
                }}
              >
                <span>Classroom &amp; Live Online batches across all 15 centres</span>
                <Link
                  to="/contact"
                  onClick={() => setOpenMainMenu(null)}
                  style={{
                    color: "#097D8A",
                    fontWeight: 700,
                    textDecoration: "none",
                    textTransform: "none",
                  }}
                >
                  Book Free Demo →
                </Link>
              </div>
            </div>
          </div>
          </div>
        )}
      </div>
    </div>
  );
};



const Header = () => {
  const [open, setOpen] = useState({ submenu: "", open: false });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(""); // Track which submenu is open
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === '/';

  // Check if current page is a branch page
  const isBranchPage = () => {
    const branchPaths = [
      '/medical-coding-training-coimbatore', '/coimbatore', '/kerala', '/hyderabad', '/maharashtra',
      '/kochi', '/trivandrum', '/ameerpet', '/dilsukhnagar',
      '/tirupathi', '/trichy', '/salem', '/vizag',
      '/medical-coding-classes-hopes-coimbatore', '/Medical-Coding-Excellence-at-Hopes',
      '/medical-coding-institute-saravanampatti-coimbatore', '/Top-Medical-Coding-Training-Saravanampatti',
      '/medical-coding-course-gandhipuram-coimbatore', '/Premier-Medical-Coding-Institute-Gandhipuram',
      '/Medical-Coding-Academy-Kochi',
      '/Advanced-Medical-Coding-Tiruvandrum', '/Trusted-Medical-Coding-Ameerpet',
      '/Professional-Medical-Coding-Dilsukhnagar', '/Expert-Medical-Coding-Tirupathi',
      '/Career-Focused-Medical-Coding-Trichy', '/Future-Ready-Medical-Coding-Salem',
      '/Innovative-Medical-Coding-Vizag', '/Medical-Coding-Training-Kolhapur',
      '/kolhapur', '/Advanced-Medical-Coding-Pune', '/pune',
      '/medical-coding-course-pune', '/medical-coding-course-pune/',
      '/medical-coding-course-theni', '/theni'
    ];
    return branchPaths.some((p) => p.toLowerCase() === location.pathname.toLowerCase());
  };

  // Check if current page is a course page
  const isCoursePage = () => {
    const coursePaths = [
      '/cpc', '/cic', '/coc', '/cpma', '/crc', '/cpb', '/cedc', '/cemc',
      '/cdeo', '/cdei', '/cppm', '/surgery', '/ed', '/em', '/radiology',
      '/anesesthesia', '/ip-drg', '/hcc', '/ivr', '/ccs', '/ccs-p', '/rhia',
      '/rhit', '/ccc', '/him', '/cdi', '/revenue-cycle-management-course',
      '/revenue-cycle-management-course/', '/rcm-training-in-saudi-arabia',
      '/rcm-training-in-saudi-arabia/', '/circc', '/chcb'
    ];
    return coursePaths.includes(location.pathname.toLowerCase());
  };
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    setOpen({ submenu: "", open: false });
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    setOpen({ submenu: "", open: false });
  }, [location]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"; // Disable scrolling
    } else {
      document.body.style.overflow = "auto"; // Enable scrolling when closed
    }

    return () => {
      document.body.style.overflow = "auto"; // Cleanup on unmount
    };
  }, [mobileMenuOpen]);

  const submenu = {
    courses: [
      {
        label: "AAPC",
        courseMenu: [
          { label: "CPC", path: "/cpc" },
          { label: "CIC", path: "/cic" },
          { label: "COC", path: "/coc" },
          { label: "CPMA", path: "/cpma" },
          { label: "CRC", path: "/crc" },
          { label: "CPB", path: "/cpb" },
          { label: "CEDC", path: "/cedc" },
          { label: "CEMC", path: "/cemc" },
          { label: "CDEO", path: "/cdeo" },
          { label: "CDEI", path: "/cdei" },
          { label: "CPPM", path: "/cppm" },
        ],
      },
      {
        label: "SPECIALTY TRAINING",
        courseMenu: [
          { label: "SURGERY", path: "/surgery" },
          { label: "ED", path: "/ed" },
          { label: "EM", path: "/em" },
          { label: "RADIOLOGY", path: "/radiology" },
          { label: "ANESTHESIA", path: "/anesesthesia" },
          { label: "IP DRG", path: "/ip-drg" },
          { label: "HCC", path: "/hcc" },
          { label: "IVR", path: "/ivr" },
          { label: "CDI", path: "/cdi" },
          { label: "RCM", path: "/revenue-cycle-management-course" },
          { label: "RCM (Saudi Arabia)", path: "/rcm-training-in-saudi-arabia" },
          { label: "CIRCC", path: "/circc" },
          { label: "CHC-B", path: "/chcb" },
        ],
      },
      {
        label: "AHIMA",
        courseMenu: [
          { label: "CCS", path: "/ccs" },
          { label: "CCS-P", path: "/ccs-p" },
          { label: "RHIA", path: "/rhia" },
          { label: "RHIT", path: "/rhit" },
        ],
      },
      {
        label: "HIMAA",
        courseMenu: [
          { label: "CCC", path: "/ccc" },
          { label: "HIM", path: "/him" },
        ],
      },
    ],
    branches: [
      {
        label: "COIMBATORE",
        hubPath: "/medical-coding-training-coimbatore",
        courseMenu: [
          { label: "Hopes", path: "/medical-coding-classes-hopes-coimbatore" },
          { label: "Saravanampatti", path: "/medical-coding-institute-saravanampatti-coimbatore" },
          { label: "Gandhipuram", path: "/medical-coding-course-gandhipuram-coimbatore" },
        ],
      },
      {
        label: "KERALA",
        hubPath: "/kerala",
        courseMenu: [
          { label: "Kochi", path: "/Medical-Coding-Academy-Kochi" },
          { label: "Thiruvananthapuram", path: "/Advanced-Medical-Coding-Tiruvandrum" },
        ],
      },
      {
        label: "HYDERABAD",
        hubPath: "/hyderabad",
        courseMenu: [
          { label: "Ameerpet", path: "/Trusted-Medical-Coding-Ameerpet" },
          { label: "Dilsukhnagar", path: "/Professional-Medical-Coding-Dilsukhnagar" },
        ],
      },
      {
        label: "MAHARASHTRA",
        hubPath: "/maharashtra",
        courseMenu: [
          { label: "Pune", path: "/medical-coding-course-pune" },
          { label: "Kolhapur", path: "/Medical-Coding-Training-Kolhapur" },
        ],
      },
      {
        label: "OTHER LOCATIONS",
        courseMenu: [
          { label: "Tirupathi", path: "/Expert-Medical-Coding-Tirupathi" },
          { label: "Trichy", path: "/Career-Focused-Medical-Coding-Trichy" },
          { label: "Salem", path: "/Future-Ready-Medical-Coding-Salem" },
          { label: "Theni", path: "/medical-coding-course-theni" },
          { label: "Vizag", path: "/Innovative-Medical-Coding-Vizag" },
        ],
      },
    ],
  };

  return (
    <>
      <header className="glass-header tf-header-overlay">
        <nav className="navbar">

          {/* Navigation Menu */}
          <div
            className="App"
            onMouseLeave={() => setOpen({ submenu: "", open: false })}
            style={{ width: "100%", display: "flex" }}
          >
            <div
              style={{
                alignItems: "center",
                position: "relative",
                height: "auto",
                width: "100%",
                maxWidth: "1400px",
                margin: "0 auto",
                padding: "0 16px",
                boxSizing: "border-box"
              }}
              className="tf-nav-row w-full"
            >
              <div className="tf-nav-spacer" aria-hidden="true" />
              <div className="tf-nav-pill">
                {/* Hamburger Menu - Only show on mobile/tablet, placed on the LEFT */}
                {isMobile && (
                  <div
                    className="hamburger"
                    role="button"
                    tabIndex={0}
                    aria-label="Toggle menu"
                    aria-expanded={mobileMenuOpen}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setMobileMenuOpen(!mobileMenuOpen);
                      }
                    }}
                  >
                    {mobileMenuOpen ? '✕' : '☰'}
                  </div>
                )}

                {/* Logo - always visible */}
                <div className="logo tf-logo-chip tf-logo-inline">
                  <a href="/" aria-label="ThoughtFlows Medical Coding Academy home">
                    <img src={logo} alt="ThoughtFlows Medical Coding Academy logo" />
                    <span className="tf-sr-only">ThoughtFlows Medical Coding Academy home</span>
                  </a>
                </div>

                <ul
                  className={`border-gray-300 sm:shadow md:shadow-none menu ${mobileMenuOpen ? "open" : ""
                    }`}
                >

                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                    className="py-2 whitespace-nowrap"
                  >
                    <Link
                      to="/"
                      className={`text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${location.pathname === '/' ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                        }`}
                    >
                      Home
                    </Link>
                  </div>
                </li>
                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                    className="py-2 whitespace-nowrap"
                  >
                    <Link
                      to="/about"
                      className={`text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${location.pathname === '/about' ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                        }`}
                    >
                      About us
                    </Link>
                  </div>
                </li>
                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() =>
                      !isMobile && setOpen({ submenu: "courses", open: true })
                    }
                    onClick={() =>
                      isMobile &&
                      setSubmenuOpen(submenuOpen === "courses" ? "" : "courses")
                    }
                    className={`py-2 whitespace-nowrap text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${isCoursePage() ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                      }`}
                  >
                    Courses
                  </div>
                  {submenuOpen === "courses" && (
                    <div className="mobile-submenu border-gray-300 shadow rounded">
                      {submenu.courses.map((item, index) => (
                        <div key={index} style={{
                          display: "block",
                          width: "100%",
                          borderBottom: index < submenu.courses.length - 1 ? "1px solid #e5f7f8" : "none",
                          paddingBottom: "8px",
                          marginBottom: "0"
                        }}>
                          <div style={{
                            fontWeight: 700,
                            padding: "12px 16px 6px",
                            fontSize: "13px",
                            color: "#097D8A",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            borderLeft: "3px solid #097D8A",
                            marginLeft: "8px",
                            marginBottom: "4px"
                          }}>
                            {item.label}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "0px", alignItems: "flex-start", paddingLeft: "16px" }}>
                            {item.courseMenu.map((course, i) => (
                              <Link
                                style={{
                                  color: "#06b6d4",
                                  display: "block",
                                  width: "100%",
                                  padding: "7px 12px",
                                  textDecoration: "none",
                                  fontSize: "14px",
                                  fontWeight: "500",
                                  borderRadius: "6px",
                                  transition: "background 0.2s, color 0.2s"
                                }}
                                key={i}
                                to={course.path}
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  setSubmenuOpen("");
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = "#f0fdfe"; e.currentTarget.style.color = "#0891b2"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#06b6d4"; }}
                              >
                                {course.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                  )}
                </li>
                <li className="multiple-dropdown">
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                  >
                    <DropdownMenu isBranchPage={isBranchPage} />
                  </div>
                </li>
                <li className="multiple-dropdown-sub">

                  <div
                    style={{ fontWeight: "500", cursor: "pointer", color: "#0b3a66" }}
                    onMouseEnter={() =>
                      !isMobile && setOpen({ submenu: "branches", open: true })
                    }
                    onClick={() =>
                      isMobile &&
                      setSubmenuOpen(
                        submenuOpen === "branches" ? "" : "branches"
                      )
                    }
                    className={`py-2 relative transition-all duration-300 ${isBranchPage() ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                      }`}
                  >
                    Branches
                  </div>
                  {submenuOpen === "branches" && (
                    <div className="mobile-submenu border-gray-300 shadow rounded">
                      {submenu.branches.map((item, index) => (
                        <div key={index} style={{
                          display: "block",
                          width: "100%",
                          borderBottom: index < submenu.branches.length - 1 ? "1px solid #e5f7f8" : "none",
                          paddingBottom: "8px"
                        }}>
                          {item.hubPath ? (
                            <Link
                              to={item.hubPath}
                              style={{
                                display: "block",
                                fontWeight: 700,
                                padding: "12px 16px 6px",
                                color: "#097D8A",
                                fontSize: "14px",
                                textDecoration: "none",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                borderLeft: "3px solid #097D8A",
                                marginLeft: "8px"
                              }}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setSubmenuOpen("");
                              }}
                            >
                              {item.label} &rarr;
                            </Link>
                          ) : (
                            <div
                              style={{
                                display: "block",
                                fontWeight: 700,
                                padding: "12px 16px 6px",
                                color: "#1f2937",
                                fontSize: "14px",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                                borderLeft: "3px solid #e5e7eb",
                                marginLeft: "8px"
                              }}
                            >
                              {item.label}
                            </div>
                          )}
                          <div style={{ display: "flex", flexDirection: "column", paddingLeft: "16px" }}>
                            {item.courseMenu.map((branch, i) => (
                              <Link
                                style={{
                                  color: "#06b6d4",
                                  display: "block",
                                  width: "100%",
                                  padding: "7px 12px",
                                  textDecoration: "none",
                                  fontSize: "14px",
                                  fontWeight: "500",
                                  borderRadius: "6px",
                                  transition: "background 0.2s, color 0.2s"
                                }}
                                key={i}
                                to={branch.path}
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  setSubmenuOpen("");
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = "#f0fdfe"; e.currentTarget.style.color = "#0891b2"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#06b6d4"; }}
                              >
                                {branch.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                    className="py-2 whitespace-nowrap"
                  >
                    <Link
                      to="/ourteam"
                      className={`text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${location.pathname === '/ourteam' ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                        }`}
                    >
                      Our team
                    </Link>
                  </div>
                </li>
                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                    className="py-2 whitespace-nowrap"
                  >
                    <Link
                      to="/placements"
                      className={`text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${location.pathname === '/placements' ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                        }`}
                    >
                      Placements
                    </Link>
                  </div>
                </li>
                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                    className="py-2 whitespace-nowrap"
                  >
                    <Link
                      to="/gallery"
                      className={`text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${location.pathname === '/gallery' ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                        }`}
                    >
                      Gallery
                    </Link>
                  </div>
                </li>
                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                    className="py-2 whitespace-nowrap"
                  >
                    <Link
                      to="/blog"
                      className={`text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${location.pathname.startsWith('/blog') ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                        }`}
                    >
                      Blog
                    </Link>
                  </div>
                </li>
                <li>
                  <div
                    style={{ fontWeight: "500", cursor: "pointer" }}
                    onMouseEnter={() => setOpen({ submenu: "", open: false })}
                    className="py-2 whitespace-nowrap"
                  >
                    <Link
                      to="/contact"
                      className={`text-cyan-500 relative transition-all duration-300 hover:text-cyan-400 ${location.pathname === '/contact' ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-cyan-500 after:transition-all after:duration-300' : 'hover:after:content-[""] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-0.5 hover:after:bg-cyan-400 hover:after:transition-all hover:after:duration-300'
                        }`}
                    >
                      Contact us
                    </Link>
                  </div>
                </li>

              </ul>
            </div>

              <div className="tf-nav-cta">
                <Link to="/contact" className="tf-apply-btn">
                  Apply Now
                </Link>
              </div>
            </div>

            {/* Submenu */}
            {open.open && open.submenu === "courses" && (
              <div
                style={{
                  position: "absolute",
                  top: "92%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "min(960px, 94vw)",
                  maxHeight: "calc(100vh - 96px)",
                  overflowY: "auto",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  boxShadow: "0 20px 50px rgba(15, 23, 42, 0.14)",
                  padding: "26px 30px 18px",
                  zIndex: 1000,
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr 1.45fr 0.75fr 0.65fr",
                    gap: "24px",
                    alignItems: "start",
                  }}
                >
                  {submenu.courses.map((group, gi) => {
                    const useTwoCols = group.courseMenu.length > 6;
                    return (
                      <div key={gi}>
                        <div
                          style={{
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            color: "#0f172a",
                            marginBottom: "14px",
                            letterSpacing: "0.02em",
                          }}
                        >
                          {group.label}
                        </div>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: useTwoCols ? "repeat(2, minmax(0, 1fr))" : "1fr",
                            gap: "6px 12px",
                          }}
                        >
                          {group.courseMenu.map((course, ci) => {
                            const meta = courseIconMap[course.path] || { Icon: BookOpen, color: "#097D8A" };
                            const IconComp = meta.Icon;
                            const isCurrent = location.pathname.toLowerCase() === course.path.toLowerCase();
                            const isWide = useTwoCols && course.label.length > 14;
                            return (
                              <Link
                                key={ci}
                                to={course.path}
                                style={{
                                  gridColumn: isWide ? "1 / -1" : "auto",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "9px",
                                  padding: "6px 8px",
                                  borderRadius: "8px",
                                  fontSize: "0.84rem",
                                  fontWeight: isCurrent ? 700 : 500,
                                  color: isCurrent ? "#097D8A" : "#334155",
                                  backgroundColor: isCurrent ? "#f0fdfa" : "transparent",
                                  textDecoration: "none",
                                  transition: "background-color 0.15s ease, color 0.15s ease",
                                  whiteSpace: "nowrap",
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.backgroundColor = "#f1f5f9";
                                  e.currentTarget.style.color = "#0f172a";
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.backgroundColor = isCurrent ? "#f0fdfa" : "transparent";
                                  e.currentTarget.style.color = isCurrent ? "#097D8A" : "#334155";
                                }}
                              >
                                <IconComp
                                  size={15}
                                  style={{ color: meta.color, flexShrink: 0 }}
                                  aria-hidden="true"
                                />
                                <span>{course.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Clean Bottom Footer Bar */}
                <div
                  style={{
                    marginTop: "20px",
                    paddingTop: "14px",
                    borderTop: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                    fontSize: "0.8rem",
                    color: "#475569",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <Stethoscope size={13} style={{ color: "#06b6d4" }} /> AAPC
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <HeartPulse size={13} style={{ color: "#ec4899" }} /> Specialty
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <BadgeCheck size={13} style={{ color: "#6366f1" }} /> AHIMA
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <BookOpen size={13} style={{ color: "#10b981" }} /> HIMAA
                    </span>
                  </div>
                  <Link
                    to="/contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      color: "#097D8A",
                      fontWeight: 700,
                      fontSize: "0.84rem",
                      textDecoration: "none",
                    }}
                  >
                    <span>Enquire about courses</span>
                    <ChevronRight size={15} />
                  </Link>
                </div>
              </div>
            )}

            {open.open && open.submenu === "branches" && (
              <div
                style={{
                  position: "absolute",
                  top: "92%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "min(1040px, 95vw)",
                  maxHeight: "calc(100vh - 96px)",
                  overflowY: "auto",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  boxShadow: "0 20px 50px rgba(15, 23, 42, 0.14)",
                  padding: "26px 32px 18px",
                  zIndex: 1000,
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.05fr 1.45fr 1.05fr 0.9fr 0.95fr",
                    gap: "24px",
                    alignItems: "start",
                  }}
                >
                  {submenu.branches.map((group, gi) => (
                    <div key={gi}>
                      {group.hubPath ? (
                        <Link
                          to={group.hubPath}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "0.84rem",
                            fontWeight: 700,
                            color: "#0f172a",
                            marginBottom: "14px",
                            letterSpacing: "0.02em",
                            textDecoration: "none",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = "#097D8A";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = "#0f172a";
                          }}
                        >
                          <span>{group.label}</span>
                          <ChevronRight size={14} style={{ color: "#097D8A" }} />
                        </Link>
                      ) : (
                        <div
                          style={{
                            fontSize: "0.84rem",
                            fontWeight: 700,
                            color: "#0f172a",
                            marginBottom: "14px",
                            letterSpacing: "0.02em",
                          }}
                        >
                          {group.label}
                        </div>
                      )}
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        {group.courseMenu.map((branch, bi) => {
                          const isCurrent = location.pathname.toLowerCase() === branch.path.toLowerCase();
                          return (
                            <Link
                              key={bi}
                              to={branch.path}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "9px",
                                padding: "6px 8px",
                                borderRadius: "8px",
                                fontSize: "0.84rem",
                                fontWeight: isCurrent ? 700 : 500,
                                color: isCurrent ? "#097D8A" : "#334155",
                                backgroundColor: isCurrent ? "#f0fdfa" : "transparent",
                                textDecoration: "none",
                                transition: "background-color 0.15s ease, color 0.15s ease",
                                whiteSpace: "nowrap",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "#f1f5f9";
                                e.currentTarget.style.color = "#0f172a";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = isCurrent ? "#f0fdfa" : "transparent";
                                e.currentTarget.style.color = isCurrent ? "#097D8A" : "#334155";
                              }}
                            >
                              <CityLandmarkIcon path={branch.path} />
                              <span>{branch.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Clean Bottom Footer Bar */}
                <div
                  style={{
                    marginTop: "20px",
                    paddingTop: "14px",
                    borderTop: "1px solid #e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                    fontSize: "0.8rem",
                    color: "#475569",
                  }}
                >
                  <span>
                    <strong style={{ color: "#0f172a" }}>15 Centres Across India</strong> · Classroom &amp; Live Online Training
                  </span>
                  <Link
                    to="/contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      color: "#097D8A",
                      fontWeight: 700,
                      fontSize: "0.84rem",
                      textDecoration: "none",
                    }}
                  >
                    <span>Find nearest branch</span>
                    <ChevronRight size={15} />
                  </Link>
                </div>
              </div>
            )}
          </div>

        </nav>
      </header>

      {/* Side Menu Bar (Home Theme Drawer) */}
      <SideMenuBar
        isOpen={sideMenuOpen}
        onClose={() => setSideMenuOpen(false)}
      />

    </>
  );
};

export default Header;