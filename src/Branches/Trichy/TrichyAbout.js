import React from 'react';
import { mediaUrl } from '../../config/media';
import { LuxSection, LuxSplit } from '../common/LuxSections';

const TrichyAbout = () => {
  return (
    <LuxSection tone="light">
      <LuxSplit
        image={mediaUrl("images/Interiors/trichy/trichy-interior-01.jpg")}
        imageAlt="ThoughtFlows Medical Coding Academy Trichy reception and lobby"
        eyebrow="Trichy Campus"
        title="No. 1 Medical Coding Institute in"
        accent="Trichy"
      >
        <p>
          Welcome to Thoughtflows Medical Coding Academy, the leading training institute in Trichy, committed to providing world-class education and empowering aspiring medical coders with the skills and knowledge needed to excel in the healthcare industry.
        </p>
        <p>
          With a track record of excellence, experienced AAPC-certified trainers, and a dedication to nurturing talent, we stand out as the preferred choice for those seeking quality medical coding training in Trichy.
        </p>
      </LuxSplit>
    </LuxSection>
  );
};

export default TrichyAbout;
