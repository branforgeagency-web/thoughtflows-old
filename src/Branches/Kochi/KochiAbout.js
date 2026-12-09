import React from "react";
import { Briefcase, GraduationCap, Globe2, TrendingUp, Wallet, Laptop, Award } from "lucide-react";
import { mediaUrl } from "../../config/media";
import { LuxSection, LuxSplit, LuxHead, LuxValues } from "../common/LuxSections";

function KochiAbout() {
  return (
    <>
      <LuxSection tone="light">
        <LuxSplit
          image={mediaUrl("images/Interiors/kochi/kochi-photo-05.jpg")}
          imageAlt="ThoughtFlows Kochi campus reception"
          eyebrow="Medical Coding in Kochi"
          title="Why Medical Coding is Gaining Popularity in"
          accent="Kochi"
        >
          <p>
            Medical coding is in increasing demand in Kochi since the city is a major center for both healthcare and business in Kerala. As a result, there is growing need for personnel to provide various support services in the revenue cycle of healthcare organizations. More and more people in Kochi and Ernakulam are enrolling in medical coding courses to obtain the training and credentials necessary to begin a career in this field. With the increasing number of medical coding jobs available both in Kerala and elsewhere, completing medical coding training in Kochi would be prudent for anyone interested in this career.
          </p>
        </LuxSplit>
      </LuxSection>

      <LuxSection tone="tint">
        <LuxHead
          eyebrow="Career Benefits"
          title="Benefits of a Medical Coding Career for"
          accent="Kochi Students"
          intro="More and more people are considering medical coding as a career. It's a non-clinical healthcare job with growing demand in India and abroad. Medical coders assign codes to diagnoses, treatments and procedures using coding systems such as ICD-10-CM, CPT and HCPCS. Hospitals and insurance companies use these codes for purposes such as reimbursement. That's why many graduates in Kochi and across Kerala are joining a medical coding course in Kochi, for benefits like:"
        />
        <div className="kochi-benefits">
        <LuxValues
          items={[
            { icon: Briefcase, title: "Non-clinical healthcare career", text: "No direct patient care" },
            { icon: GraduationCap, title: "Open to graduates from all streams", text: "Arts, commerce, science, engineering and life sciences, with no healthcare background needed" },
            { icon: Award, title: "Globally recognised certification", text: "Credentials such as CPC (from AAPC) are valued in India and abroad" },
            { icon: Globe2, title: "Growing job demand", text: "Medical coding jobs in Kerala, across India and with international healthcare companies" },
            { icon: Wallet, title: "Salary growth with experience", text: "Pay increases as you gain experience and certifications" },
            { icon: Laptop, title: "Work flexibility", text: "Remote and hybrid roles become available after some experience" },
            { icon: TrendingUp, title: "Long-term career path", text: "Grow into coding audit, quality, CDI or RCM leadership roles" },
          ]}
        />
        </div>
      </LuxSection>
    </>
  );
}

export default KochiAbout;
