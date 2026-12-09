import React from "react";
import { MapPin } from "lucide-react";
import { mediaUrl } from "../../config/media";
import { LuxSection, LuxSplit } from "../common/LuxSections";

function KochiStick() {
  return (
    <LuxSection tone="light">
      <LuxSplit
        image={mediaUrl("images/Interiors/kochi/kochi-photo-03.jpg")}
        imageAlt="ThoughtFlows Kochi campus lobby and learning spaces"
        eyebrow="Learning Modes"
        title="Classroom or Online"
        accent="Medical Coding Training?"
      >
        <p>
          Everyone learns in their own way, and has different time commitments. Because of this, we offer both in-class and online courses for you to choose from.
        </p>
        <div className="lux-stack">
          <div className="lux-stack-item">
            <h3>Medical Coding Classes in Kochi</h3>
            <p>
              The Kochi branch at Edappally offers classroom training, where you learn directly from an instructor and work through coding exercises together. You can get help from the trainer and learn alongside other students. If you prefer this kind of structured setting, our classroom medical coding course in Kochi is the ideal choice.
            </p>
            <p style={{ display: "flex", gap: 8, alignItems: "flex-start", marginTop: 12 }}>
              <MapPin size={18} color="#097d8a" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>
                <strong style={{ color: "#0b2239" }}>Location:</strong> 4 th floor, Vee Vee Tower, road, near Bhima Jewels, NH Bye Pass, Edappally, Kochi, Ernakulam, Keralam 682024
              </span>
            </p>
          </div>
          <div className="lux-stack-item">
            <h3>Online Medical Coding Training</h3>
            <p>
              Can't attend classes in person? Join our live online medical coding classes from anywhere with an internet connection. Trainers teach every session live, so you can ask questions, join discussions and practise alongside other students. New batches start regularly, so you can enrol in the next one that suits you.
            </p>
          </div>
        </div>
      </LuxSplit>
    </LuxSection>
  );
}

export default KochiStick;
