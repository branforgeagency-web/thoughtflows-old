import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div style={{ borderBottom: '1px solid #e2e8f0', padding: '20px 0' }}>
      <button 
        onClick={onClick} 
        style={{ 
          width: '100%', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          background: 'none', 
          border: 'none', 
          padding: '0', 
          cursor: 'pointer',
          textAlign: 'left'
        }}
      >
        <h3 style={{ fontSize: '18px', fontWeight: '500', margin: 0, color: '#0f172a', flex: 1, paddingRight: '20px' }}>
          {question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={20} color="#64748b" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ marginTop: '15px', color: '#475569', lineHeight: '24px', fontSize: '16px', margin: '15px 0 0 0' }}>
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const KochiFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What will I learn in the medical coding training at ThoughtFlows Kochi?",
      answer: "You'll start with medical terminology, anatomy and coding guidelines, then move on to coding with ICD-10-CM, CPT and HCPCS. You'll also get specialty coding training and hands-on practice with coding software on real-world medical charts, along with live chart coding and mock exams. By the end of the course, you'll be ready to take the CPC exam and start your career."
    },
    {
      question: "Can non-science graduates join the course in Kochi?",
      answer: "Yes. Graduates from any stream can join, including arts, commerce, engineering and science. We teach anatomy and medical terminology from scratch, so you don't need any healthcare background."
    },
    {
      question: "Is medical coding a good career option in Kerala?",
      answer: "Yes. It's a stable, non-clinical healthcare career with growing opportunities in Kochi, across Kerala, India and abroad. With experience, coders can advance to roles such as coding auditor, quality analyst, CDI specialist and RCM team lead."
    },
    {
      question: "Is CPC certification required to get a medical coding job?",
      answer: "CPC certification isn't mandatory for every job, but AAPC's CPC credential is recognised worldwide and greatly improves your chances of getting hired and earning a higher salary. Every student in our medical coding course in Kochi gets complete CPC exam preparation, with regular mock exams."
    },
    {
      question: "What batch timings are available for the medical coding course in Kochi?",
      answer: "We offer morning, evening and weekend batches at our Edappally branch, so both freshers and working professionals can learn at a time that fits their schedule."
    },
    {
      question: "Does ThoughtFlows provide placement support in Kochi?",
      answer: "Yes. Students of our medical coding course in Kochi get full placement support, including resume building, interview preparation and dedicated HR guidance. With 30,000+ students already placed, we connect learners with healthcare and RCM companies in Kochi, across Kerala, the rest of India and abroad."
    },
    {
      question: "Are online classes available for students outside Kochi?",
      answer: "Yes. Students from anywhere in Kerala, India or abroad can join our live online medical coding classes. Online learners get the same trainer interaction, live chart practice, CPC exam preparation and placement support as classroom students at our Edappally branch."
    },
    {
      question: "Where is the ThoughtFlows Kochi branch located?",
      answer: "Our Kochi branch is at 4 th floor, Vee Vee Tower, road, near Bhima Jewels, NH Bye Pass, Edappally, Kochi, Ernakulam, Keralam 682024. Call or WhatsApp +91 90480 23242 or email info@thoughtflows.in to book a free career guidance session or visit the branch."
    }
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '60px auto', padding: '0 20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#0f172a', marginBottom: '15px' }}>
          Frequently Asked Questions
        </h2>
        <p style={{ color: '#64748b', fontSize: '18px' }}>
          Have questions? We're here to help you understand your journey in Medical Coding.
        </p>
      </div>
      
      <div style={{ borderTop: '1px solid #e2e8f0' }}>
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onClick={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default KochiFAQ;
