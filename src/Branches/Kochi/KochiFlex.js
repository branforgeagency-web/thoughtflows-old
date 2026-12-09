import React from "react";
import { LuxBatchBand } from "../common/LuxSections";

function KochiFlex() {
  return (
    <LuxBatchBand
      eyebrow="Batch Timings"
      title="Batch Timings That"
      accent="Fit Your Life"
      paragraphs={[
        "Life is busy, so our medical coding training in Kochi offers flexible batch timings at our Edappally branch, for students and working professionals across Ernakulam and Kerala.",
        "Affordable Fees & EMI Options: Quality training at an affordable fee, with easy EMI options available. Contact us for the current fee structure.",
      ]}
      chips={[
        "Morning Batches — For full-time learners looking for dedicated daytime training",
        "Evening Batches — For working professionals who want to learn after office hours",
        "Weekend Batches — For anyone with busy weekday commitments",
      ]}
    />
  );
}

export default KochiFlex;
