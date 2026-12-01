import React from "react";
import { LuxBatchBand } from "../common/LuxSections";

function TrichyFlex() {
  return (
    <LuxBatchBand
      eyebrow="Batch Timings"
      title="Flexible Learning Options in"
      accent="Trichy"
      paragraphs={[
        "Understanding the diverse needs of our students in Trichy, we offer multiple learning formats to fit your schedule—along with live online learning options for working professionals.",
        "Our flexible approach ensures that quality medical coding education is accessible to everyone, regardless of their current commitments or schedule constraints.",
      ]}
      chips={[
        "Morning batches — 9:00 AM to 12:00 PM",
        "Afternoon batches — 2:00 PM to 5:00 PM",
        "Evening batches — 6:00 PM to 9:00 PM",
        "Weekend intensive programs",
      ]}
    />
  );
}

export default TrichyFlex;
