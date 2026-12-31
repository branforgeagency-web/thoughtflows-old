import React from "react";
import { Link } from "react-router-dom";
import "./FranchiseCircleBadge.css";

/* Franchise nameplate: a dark glass plaque lit from above by a slim gold
   picture light. Animation is CSS only (transform / opacity), see the .css file.
   Used under "Apply Now" in the desktop header and fixed top-right on mobile. */
const FranchiseCircleBadge = ({ className = "" }) => {
  return (
    <div className={className}>
      <Link
        to="/medical-coding-franchise-india"
        aria-label="Explore ThoughtFlows Medical Coding Franchise Opportunities"
        title="ThoughtFlows Franchise Opportunity"
        className="tf-fr"
      >
        <span className="tf-fr-float">
          <span className="tf-fr-pool" aria-hidden="true" />
          <span className="tf-fr-rim" aria-hidden="true">
            <span className="tf-fr-trace" />
          </span>
          <span className="tf-fr-plate">
            <span className="tf-fr-beam" aria-hidden="true" />
            <span className="tf-fr-title">Franchise</span>
            <span className="tf-fr-sub">Opportunity</span>
            <span className="tf-fr-sheen" aria-hidden="true" />
          </span>
          <span className="tf-fr-lamp" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
};

export default FranchiseCircleBadge;
