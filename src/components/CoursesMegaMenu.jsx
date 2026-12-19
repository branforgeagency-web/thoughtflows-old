import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Stethoscope,
  Building2,
  Globe2,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  COURSES_MENU_DATA,
  FEATURED_PROGRAM_IMAGE,
} from "../data/coursesMenuData";
import "./CoursesMegaMenu.css";

const CATEGORY_ICONS = {
  aapc: Award,
  specialty: Stethoscope,
  ahima: Building2,
  himaa: Globe2,
};

export const CoursesMegaMenu = ({ isOpen, onClose, menuId = "courses-mega-menu" }) => {
  const [activeCategoryId, setActiveCategoryId] = useState(COURSES_MENU_DATA[0].id);

  const activeCategory =
    COURSES_MENU_DATA.find((cat) => cat.id === activeCategoryId) ||
    COURSES_MENU_DATA[0];

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id={menuId}
      className="tf-mega-backdrop-wrap"
      role="region"
      aria-label="Courses directory"
    >
      <div className="tf-mega-panel">
        {/* Left Section: Course Categories */}
        <div className="tf-mega-sidebar" aria-label="Course categories">
          <p className="tf-mega-sidebar-heading">Certification Tracks</p>
          {COURSES_MENU_DATA.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Award;
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                className={`tf-mega-cat-btn ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                onMouseEnter={() => setActiveCategoryId(category.id)}
                onClick={() => setActiveCategoryId(category.id)}
              >
                <span className="tf-mega-cat-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <span className="tf-mega-cat-content">
                  <span className="tf-mega-cat-title-row">
                    <span className="tf-mega-cat-title">
                      {category.shortLabel || category.label}
                    </span>
                    <ChevronRight
                      className="tf-mega-cat-arrow"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="tf-mega-cat-desc">{category.description}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Center Section: Course Collection */}
        <div className="tf-mega-courses-pane">
          <div className="tf-mega-pane-header">
            <div>
              <h3 className="tf-mega-pane-title">
                {activeCategory.shortLabel || activeCategory.label}
              </h3>
              <p className="tf-mega-pane-subtitle">{activeCategory.description}</p>
            </div>
            <span className="tf-mega-count-badge">{activeCategory.badge}</span>
          </div>

          <div className="tf-mega-grid">
            {activeCategory.courses.map((course) => (
              <Link
                key={course.path}
                to={course.path}
                className="tf-mega-course-card"
                onClick={() => onClose(false)}
              >
                <span className="tf-mega-course-top">
                  <span className="tf-mega-course-code">{course.label}</span>
                  <ArrowUpRight
                    className="tf-mega-course-arrow"
                    aria-hidden="true"
                  />
                </span>
                {course.fullName && (
                  <span className="tf-mega-course-name">{course.fullName}</span>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Section: Featured Course Spotlight */}
        <aside className="tf-mega-featured" aria-label="Featured programs">
          <div className="tf-mega-featured-media">
            <img
              src={activeCategory.featuredImage || FEATURED_PROGRAM_IMAGE}
              alt={`${activeCategory.shortLabel || activeCategory.label} medical coding program`}
              className="tf-mega-featured-img"
              loading="lazy"
            />
          </div>

          <div className="tf-mega-featured-body">
            <p className="tf-mega-featured-eyebrow">
              <Sparkles
                size={11}
                style={{ display: "inline", marginRight: 4, verticalAlign: "-1px" }}
                aria-hidden="true"
              />
              ThoughtFlows Academy
            </p>
            <h4 className="tf-mega-featured-title">Explore Our Programs</h4>
            <p className="tf-mega-featured-desc">
              Industry-aligned medical coding certifications with hands-on chart
              training and dedicated placement support.
            </p>
          </div>

          <Link
            to="/contact"
            className="tf-mega-featured-cta"
            onClick={() => onClose(false)}
          >
            <span>Explore Courses</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
};

export const MobileCoursesAccordion = ({ onNavigate }) => {
  const [expandedCatId, setExpandedCatId] = useState(COURSES_MENU_DATA[0].id);

  const toggleCategory = (id) => {
    setExpandedCatId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="tf-mobile-courses-accordion">
      {COURSES_MENU_DATA.map((category) => {
        const Icon = CATEGORY_ICONS[category.id] || Award;
        const isExpanded = expandedCatId === category.id;
        const panelId = `mobile-course-cat-${category.id}`;

        return (
          <div key={category.id} className="tf-mobile-acc-item">
            <button
              type="button"
              className="tf-mobile-acc-trigger"
              aria-expanded={isExpanded}
              aria-controls={panelId}
              onClick={() => toggleCategory(category.id)}
            >
              <span className="tf-mobile-acc-left">
                <span className="tf-mobile-acc-icon" aria-hidden="true">
                  <Icon size={16} strokeWidth={2} />
                </span>
                <span>
                  <span className="tf-mobile-acc-label">
                    {category.shortLabel || category.label}
                  </span>
                  <span className="tf-mobile-acc-count">{category.badge}</span>
                </span>
              </span>
              <ChevronDown
                className="tf-mobile-acc-chevron"
                aria-hidden="true"
              />
            </button>

            {isExpanded && (
              <div id={panelId} className="tf-mobile-acc-list">
                {category.courses.map((course) => (
                  <Link
                    key={course.path}
                    to={course.path}
                    className="tf-mobile-course-link"
                    onClick={onNavigate}
                  >
                    <span>
                      <span className="tf-mobile-course-code">
                        {course.label}
                      </span>
                      {course.fullName && (
                        <span className="tf-mobile-course-name">
                          {course.fullName}
                        </span>
                      )}
                    </span>
                    <ArrowUpRight
                      className="tf-mobile-course-arrow"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
