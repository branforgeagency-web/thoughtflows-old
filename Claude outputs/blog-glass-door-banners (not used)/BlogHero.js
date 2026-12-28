import React, { useContext, useRef } from "react";
import { Link } from "react-router-dom";
import { PopupContext } from "../context/PopupContext";
import { mediaUrl } from "../config/media";
import "./BlogHero.css";

/**
 * Banner for the blog articles.
 *  color  the "glass" colour of this article's door
 *  ink    "light" or "dark" text on that colour
 *  shape  edge of the glass: "door", "arch" or "slant"
 *  room   photo of one of our branches (path under images/Interiors/)
 *  focus  which part of the photo to keep in view (CSS object-position)
 *  art    the drawing for this article (BlogHeroArt.js)
 *  children  introduction paragraphs, shown under the banner
 */
export default function BlogHero({
  color,
  ink = "light",
  shape = "door",
  room,
  focus = "50% 50%",
  topic,
  title,
  lead,
  byline,
  art,
  artSide = "center",
  children,
}) {
  const { setIsOpen } = useContext(PopupContext);
  const introRef = useRef(null);

  const startReading = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    introRef.current.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <header
        className={`blog-hero blog-hero--${shape} blog-hero--${ink}`}
        style={{ "--glass": color }}
      >
        <div className="blog-hero__copy">
          <nav className="blog-hero__crumbs" aria-label="Breadcrumb">
            <Link to="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span>{topic}</span>
          </nav>
          <h1 className="blog-hero__title">{title}</h1>
          <p className="blog-hero__lead">{lead}</p>
          <div className="blog-hero__actions">
            <button type="button" className="blog-hero__btn" onClick={startReading}>
              Start reading
            </button>
            <button
              type="button"
              className="blog-hero__btn blog-hero__btn--line"
              onClick={() => setIsOpen(true)}
            >
              Book a free demo
            </button>
          </div>
          <p className="blog-hero__byline">{byline}</p>
        </div>

        <div className="blog-hero__room">
          <img
            className="blog-hero__photo"
            src={mediaUrl(`images/Interiors/${room}`)}
            alt=""
            style={{ objectPosition: focus }}
          />
          <span className="blog-hero__glass" aria-hidden="true" />
          <div className={`blog-hero__art blog-hero__art--${artSide}`}>{art}</div>
          <span className="blog-hero__shutter" aria-hidden="true" />
        </div>
      </header>

      <div className="blog-intro" ref={introRef} style={{ "--glass": color }}>
        <div className="blog-intro__text">{children}</div>
      </div>
    </>
  );
}
