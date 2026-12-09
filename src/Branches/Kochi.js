import React, { useEffect } from 'react'

import KochiBanner from "./Kochi/KochiBanner";
import KochiAbout from "./Kochi/KochiAbout";
import KochiChoice from "./Kochi/KochiChoice";
import KochiCore from "./Kochi/KochiCore";
import KochiFlex from "./Kochi/KochiFlex";
import KochiStick from "./Kochi/KochiStick";
import KochiStudents from "./Kochi/KochiStudents";
import KochiOnline from "./Kochi/KochiOnline";
import KochiOnline2 from "./Kochi/KochiOnline2";
import Meta from '../Meta';
import BranchVisitUs from './common/BranchVisitUs';
import { LuxScope } from './common/LuxSections';
import KochiTestimonial from './Kochi/KochiTestimonial';
import KochiFAQ from './Kochi/KochiFAQ';
import './Kochi/KochiTheme.css';

function Kochi() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [])
  return (
    <>
      <Meta title="Medical Coding Course in Kochi | ThoughtFlows Academy" description="Medical coding course in Kochi, Kerala with global placement support. Learn ICD-10-CM, CPT and HCPCS, prepare for CPC certification and train at our Edappally branch or online." canonical="https://www.thoughtflows.in/Medical-Coding-Academy-Kochi" />

      <KochiBanner />
      <div className="kochi-theme">
      <LuxScope>
        <KochiAbout />
        <KochiChoice />
        <KochiCore />
        <KochiFlex />
        <KochiStick />
        <KochiOnline2 />
        <KochiOnline />
        {/* <KochiStudents /> */}
        <BranchVisitUs branchKey="kochi" />
        <KochiFAQ />
        <KochiTestimonial />
      </LuxScope>
      </div>
    </>
  );
}

export default Kochi;
