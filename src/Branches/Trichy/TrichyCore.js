import React from 'react';
import { Flame, HeartHandshake, Target, ShieldCheck, Repeat, Lightbulb } from 'lucide-react';
import { LuxSection, LuxHead, LuxValues } from '../common/LuxSections';

const TrichyCore = () => {
  return (
    <LuxSection tone="tint">
      <LuxHead
        eyebrow="Our Foundation"
        title="Our Core"
        accent="Values"
        intro="Successfully complete a career-focused medical coding course at ThoughtFlows Medical Coding Academy, Trichy."
      />
      <LuxValues
        items={[
          {
            icon: Flame,
            title: "Passion",
            text: "Our passion towards training drives us to deliver quality education in the healthcare industry and stand out as a leading academy in medical coding.",
          },
          {
            icon: HeartHandshake,
            title: "Loyalty",
            text: "The loyalty of ThoughtFlows is reflected in the trust and long-term success of our trainees across Tamil Nadu.",
          },
          {
            icon: Target,
            title: "Commitment",
            text: "Our commitment towards structured, practical training is the foundation of our students' certification and career success.",
          },
          {
            icon: ShieldCheck,
            title: "Responsibility",
            text: "We take responsibility for our commitment, innovation, and teaching excellence—guiding our trainees toward lasting career growth.",
          },
          {
            icon: Repeat,
            title: "Consistency",
            text: "We adhere to consistent quality standards, updated coding guidelines, and mentorship that build lasting trust with our learners.",
          },
          {
            icon: Lightbulb,
            title: "Creativity",
            text: "Our creative modules and visual teaching methods help trainees understand and remember complex medical coding concepts with ease.",
          },
        ]}
      />
    </LuxSection>
  );
};

export default TrichyCore;
