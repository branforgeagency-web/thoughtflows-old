import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
import { mediaUrl } from "../../config/media";
import { LuxSection } from "../common/LuxSections";

function KochiOnline() {
  return (
    <LuxSection tone="tint">
      <div className="lux-cta has-media">
        <div className="lux-cta-copy">
          <div className="lux-cta-block">
            <h2 className="lux-title">Start Your Medical Coding Career With ThoughtFlows</h2>
            <span className="lux-rule" />
            <p>
              Looking for a trusted medical coding academy in Kochi? ThoughtFlows offers complete training in medical fundamentals, coding and CPC exam preparation, designed to make you job-ready.
            </p>
            <p>
              We know every student learns differently, so we offer both classroom training at our Edappally branch and live online classes. Our medical coding course in Kochi gives you the skills you need to build a successful career as a certified medical coder, with dedicated placement support to help you land your first job in Kochi, across Kerala or worldwide.
            </p>
            <p>
              Have questions about our training in Kochi? Get in touch with us today. Our team is happy to help you take the first step.
            </p>
            <p style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
              <a href="tel:+919048023242" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#097d8a", fontWeight: 600 }}>
                <Phone size={16} /> Call / WhatsApp: +91 90480 23242
              </a>
              <a href="mailto:info@thoughtflows.in" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#097d8a", fontWeight: 600 }}>
                <Mail size={16} /> Email: info@thoughtflows.in
              </a>
            </p>
          </div>
          <Link to="/contact" className="lux-btn">
            <Phone size={16} /> Contact Us Now
          </Link>
        </div>
        <figure className="lux-cta-media">
          <img src={mediaUrl("images/Interiors/kochi/kochi-photo-04.jpg")} alt="ThoughtFlows Kochi campus interior" loading="lazy" decoding="async" />
        </figure>
      </div>
    </LuxSection>
  );
}

export default KochiOnline;
