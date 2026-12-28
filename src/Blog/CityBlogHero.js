import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { mediaUrl } from "../config/media";
import "./CityBlogHero.css";

/**
 * Banner for the city blog posts (Chennai, Bangalore).
 * `theme` picks the city's colours and how its photo is framed.
 * `photo` is a path in media storage, e.g. images/Interiors/hopes/hopes-photo-06.jpg
 */
export default function CityBlogHero({
  theme,
  breadcrumb,
  title,
  subtitle,
  lead,
  byline,
  photo,
  photoAlt,
  photoCaption,
  ctaLabel,
  onCta,
  links,
}) {
  // Scroll with an offset so the section heading is not hidden under the navbar
  const goToSection = (e, id) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 110,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <header className={`city-hero city-hero--${theme}`}>
      <div className="city-hero__stage">
        <div className="city-hero__inner">
          <div className="city-hero__copy">
            <nav className="city-hero__crumbs" aria-label="Breadcrumb">
              <Link to="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              <span>{breadcrumb}</span>
            </nav>
            <h1 className="city-hero__title">
              {title}{" "}
              <span className="city-hero__subtitle">{subtitle}</span>
            </h1>
            <p className="city-hero__lead">{lead}</p>
            <div className="city-hero__actions">
              <button type="button" className="city-hero__cta" onClick={onCta}>
                {ctaLabel}
              </button>
              <a
                className="city-hero__whatsapp"
                href="https://wa.me/919384576852"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
            <p className="city-hero__byline">{byline}</p>
          </div>
        </div>
        <figure className="city-hero__figure">
          <img
            className="city-hero__photo"
            src={mediaUrl(photo)}
            alt={photoAlt}
            width={2000}
            height={1333}
          />
          <figcaption className="city-hero__caption">{photoCaption}</figcaption>
        </figure>
      </div>

      <nav className="city-hero__jump" aria-label="Popular sections in this guide">
        <ul>
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={(e) => goToSection(e, link.id)}>
                <strong>{link.label}</strong>
                <span>{link.hint}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
