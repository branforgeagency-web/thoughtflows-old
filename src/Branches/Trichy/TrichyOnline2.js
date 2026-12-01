import React from "react";
import { mediaUrl } from "../../config/media";
import { LuxSection, LuxSplit, LuxStack } from "../common/LuxSections";

function TrichyOnline2() {
  return (
    <>
      <LuxSection tone="light">
        <LuxSplit
          image={mediaUrl("images/Interiors/trichy/trichy-interior-02.jpg")}
          imageAlt="Smart coding classroom at ThoughtFlows Trichy"
          eyebrow="Career Support"
          title="Your Future Secured with"
          accent="Placement Support"
        >
          <LuxStack
            blocks={[
              {
                title: "Comprehensive Job Placement Assistance",
                text: "At Thoughtflows Medical Coding Academy, we take immense pride in the success of our graduates. We maintain strong connections with leading healthcare providers and coding organizations, organizing job fairs, networking events, and resume workshops.",
              },
              {
                title: "Interview & Career Readiness",
                text: "Our job placement support includes career counseling, mock interview preparation, and direct job search assistance—equipping students with the confidence and tools to showcase their skills effectively to employers.",
              },
            ]}
          />
        </LuxSplit>
      </LuxSection>

      <LuxSection tone="tint">
        <LuxSplit
          reverse
          image={mediaUrl("images/Interiors/trichy/trichy-interior-04.jpg")}
          imageAlt="Batch study and learning space at ThoughtFlows Trichy"
          eyebrow="Accessible Education"
          title="Affordable & Flexible"
          accent="Education Ensured"
        >
          <LuxStack
            blocks={[
              {
                title: "Transparent & Affordable Fee Structures",
                text: "We believe quality education should be accessible to all aspiring medical coders. Thoughtflows offers competitive course fees and transparent structures with no hidden costs.",
              },
              {
                title: "Batches Built Around Your Schedule",
                text: "Whether you are a fresh graduate, student, or working professional, our flexible classroom and online batch timings in Trichy accommodate your lifestyle without compromising training depth.",
              },
            ]}
          />
        </LuxSplit>
      </LuxSection>
    </>
  );
}

export default TrichyOnline2;
