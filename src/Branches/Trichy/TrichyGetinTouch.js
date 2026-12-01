import React from "react";
import { mediaUrl } from "../../config/media";
import { LuxCTA } from "../common/LuxSections";

function TrichyGetinTouch() {
  return (
    <LuxCTA
      blocks={[
        {
          title: "Competitive Fees with Flexible Payment Plans",
          text: "Our Trichy institute offers competitive fees in Tamil Nadu for medical coding training, with monthly installments, EMI options, and scholarship programs for deserving students—with no hidden costs.",
        },
        {
          title: "Visit Our Trichy Campus",
          text: "Located in the heart of Trichy, our institute is easily accessible by public transport. We offer free counseling sessions, campus tours, and demo classes to help you start your medical coding career.",
        },
      ]}
      image={mediaUrl("images/Interiors/trichy/trichy-interior-05.jpg")}
      imageAlt="Counselling and discussion lounge at ThoughtFlows Trichy"
      to="/contact"
      label="Contact Us Now"
    />
  );
}

export default TrichyGetinTouch;
