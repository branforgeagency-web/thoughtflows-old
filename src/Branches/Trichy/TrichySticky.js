import React from 'react';
import { mediaUrl } from '../../config/media';
import { LuxSection, LuxSplit, LuxStack } from '../common/LuxSections';

function TrichySticky() {
  return (
    <LuxSection tone="light">
      <LuxSplit
        image={mediaUrl("images/Interiors/trichy/trichy-interior-03.jpg")}
        imageAlt="ThoughtFlows Trichy seminar and training auditorium"
        eyebrow="Practical Training & Careers"
        title="Certification & Placement in"
        accent="Trichy"
      >
        <LuxStack
          blocks={[
            {
              title: "Hands-On Training with Real Medical Records",
              text: "Our Trichy institute emphasizes practical learning through real-world medical coding scenarios. Students work with actual patient records, practice coding on industry-standard workflows, and participate in live coding sessions to build confidence from day one.",
            },
            {
              title: "Certification Preparation & Career Advancement",
              text: "Our Trichy institute prepares students for prestigious certifications including CPC (Certified Professional Coder), CCS (Certified Coding Specialist), and CIC (Certified Inpatient Coder), with comprehensive study materials, mock exams, and one-on-one guidance.",
            },
            {
              title: "100% Job Placement Assistance in Trichy",
              text: "We partner with leading hospitals, clinics, and healthcare companies across Tamil Nadu and nationwide. Our dedicated placement cell provides resume building, interview preparation, campus recruitment drives, and direct job referrals.",
            },
          ]}
        />
      </LuxSplit>
    </LuxSection>
  );
}

export default TrichySticky;
