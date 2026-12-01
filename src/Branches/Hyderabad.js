import React, { useEffect } from 'react'
import { Helmet } from 'react-helmet-async';

import HyderabadBanner from './Hyderabad/HyderabadBanner'
import HyderabadAbout from './Hyderabad/HyderabadAbout'
import HyderabadFlex from './Hyderabad/HyderabadFlex'
import HyderabadCore from './Hyderabad/HyderabadCore'
import HyderabadSticky from './Hyderabad/HyderabadSticky'
import HyderabadOnline from './Hyderabad/HyderabadOnline'
import HyderabadOnline2 from './Hyderabad/HyderabadOnline2'
import HyderabadGetinTouch from './Hyderabad/HyderabadGetinTouch'
import HyderabadStudents from './Hyderabad/HyderabadStudents'
import Meta from '../Meta';
import BranchVisitUs from './common/BranchVisitUs';
import { LuxScope } from './common/LuxSections';
import HyderabadTestimonial from './Hyderabad/HyderabadTestimonial'
import HyderabadFAQ from './Hyderabad/HyderabadFAQ'

const ameerpetSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://www.thoughtflows.in/#organization",
      "name": "ThoughtFlows Medical Coding Academy",
      "url": "https://www.thoughtflows.in/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://amplify-d16vhnu5amcbsu-ma-thoughtflowsstoragebucke-0tvgcluheq7z.s3.ap-south-1.amazonaws.com/media/images/image2.png"
      },
      "email": "info@thoughtflows.in",
      "telephone": "+91-87907-51742",
      "foundingDate": "2016",
      "founder": {
        "@type": "Person",
        "name": "Bhanumathy P",
        "jobTitle": "CEO"
      },
      "description": "ThoughtFlows Medical Coding Academy offers medical coding training, CPC exam preparation, live chart coding practice and placement support across 14 branches in India.",
      "knowsAbout": ["Medical Coding", "Medical Billing", "CPC Certification", "Denials Management", "ICD-10-CM", "CPT", "HCPCS"],
      "sameAs": [
        "https://www.facebook.com/Thoughtflowsacademy/",
        "https://www.instagram.com/thought_flows/",
        "https://www.linkedin.com/company/thoughtflows-medical-coding-academy/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.thoughtflows.in/#website",
      "url": "https://www.thoughtflows.in/",
      "name": "ThoughtFlows Medical Coding Academy",
      "inLanguage": "en-IN",
      "publisher": { "@id": "https://www.thoughtflows.in/#organization" }
    },
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet#branch",
      "name": "ThoughtFlows Medical Coding Academy",
      "alternateName": "ThoughtFlows Medical Coding Academy - Ameerpet",
      "url": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet",
      "parentOrganization": { "@id": "https://www.thoughtflows.in/#organization" },
      "logo": "https://amplify-d16vhnu5amcbsu-ma-thoughtflowsstoragebucke-0tvgcluheq7z.s3.ap-south-1.amazonaws.com/media/images/image2.png",
      "image": [
        "https://amplify-d16vhnu5amcbsu-ma-thoughtflowsstoragebucke-0tvgcluheq7z.s3.ap-south-1.amazonaws.com/media/images/Interiors/ameerpet/ameerpet-interior-05.jpg",
        "https://amplify-d16vhnu5amcbsu-ma-thoughtflowsstoragebucke-0tvgcluheq7z.s3.ap-south-1.amazonaws.com/media/images/Interiors/ameerpet/ameerpet-interior-02.jpg",
        "https://amplify-d16vhnu5amcbsu-ma-thoughtflowsstoragebucke-0tvgcluheq7z.s3.ap-south-1.amazonaws.com/media/images/Interiors/ameerpet/ameerpet-interior-04.jpg"
      ],
      "telephone": "+91-87907-51742",
      "email": "info@thoughtflows.in",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Level 6(5th Floor, Vasavi Mpm Grand, No: 606/A, Ameerpet X Road, Yella Reddy Guda",
        "addressLocality": "Hyderabad",
        "addressRegion": "Telangana",
        "postalCode": "500073",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 17.434428,
        "longitude": 78.444066
      },
      "hasMap": "https://maps.app.goo.gl/rrFTvxxupruM987J6",
      "sameAs": [
        "https://maps.app.goo.gl/rrFTvxxupruM987J6",
        "https://share.google/Ode75KMmlYZAwz2jl"
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "09:00",
          "closes": "19:00"
        }
      ],
      "areaServed": [
        { "@type": "Place", "name": "Ameerpet" },
        { "@type": "Place", "name": "Yella Reddy Guda" },
        { "@type": "Place", "name": "SR Nagar" },
        { "@type": "Place", "name": "Punjagutta" },
        { "@type": "Place", "name": "Begumpet" },
        { "@type": "Place", "name": "Kukatpally" },
        { "@type": "City", "name": "Hyderabad" }
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-87907-51742",
        "contactType": "admissions",
        "areaServed": "IN",
        "availableLanguage": ["English", "Telugu", "Hindi"]
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet#webpage",
      "url": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet",
      "name": "Medical Coding Training in Ameerpet | ThoughtFlows Institute",
      "description": "Join ThoughtFlows Ameerpet, Hyderabad for medical coding training with CPC exam preparation, live chart coding, mock exams and placement support. Morning, evening and weekend batches.",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://www.thoughtflows.in/#website" },
      "about": { "@id": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet#branch" },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://amplify-d16vhnu5amcbsu-ma-thoughtflowsstoragebucke-0tvgcluheq7z.s3.ap-south-1.amazonaws.com/media/images/Interiors/ameerpet/ameerpet-interior-05.jpg"
      },
      "breadcrumb": { "@id": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet#breadcrumb" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.thoughtflows.in/" },
        { "@type": "ListItem", "position": 2, "name": "Medical Coding Training in Ameerpet", "item": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet" }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet#faq",
      "isPartOf": { "@id": "https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet#webpage" },
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where is ThoughtFlows Medical Coding Academy located in Ameerpet?",
          "acceptedAnswer": { "@type": "Answer", "text": "ThoughtFlows Ameerpet is at Level 6(5th Floor, Vasavi Mpm Grand, No: 606/A, Ameerpet X Road, Yella Reddy Guda, Hyderabad, Telangana 500073. Call +91 87907 51742 for directions." }
        },
        {
          "@type": "Question",
          "name": "What are the timings of the ThoughtFlows Ameerpet branch?",
          "acceptedAnswer": { "@type": "Answer", "text": "The Ameerpet branch is open all 7 days, from 9 AM to 7 PM." }
        },
        {
          "@type": "Question",
          "name": "Who can join the medical coding course in Ameerpet?",
          "acceptedAnswer": { "@type": "Answer", "text": "The course is open to life science and paramedical graduates; arts, commerce and other graduates; engineering and IT graduates; freshers and recent graduates; working professionals and hospital staff; Gulf returnees and NRKs; and women restarting their careers." }
        },
        {
          "@type": "Question",
          "name": "What batch timings are available at ThoughtFlows Ameerpet?",
          "acceptedAnswer": { "@type": "Answer", "text": "We offer morning batches for full-time learners, evening batches for working professionals after office hours, and weekend batches for those busy on weekdays." }
        },
        {
          "@type": "Question",
          "name": "Does ThoughtFlows Ameerpet provide placement support?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. ThoughtFlows provides placement and HR support. Over 30,000 students have been placed across our branches." }
        },
        {
          "@type": "Question",
          "name": "Does the course prepare me for the CPC exam?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Training includes CPC exam preparation, mock exams and live chart coding practice. More than 35,000 ThoughtFlows students have cleared their exams." }
        }
      ]
    }
  ]
};

function Hyderabad() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [])
  return (
    <>
      <Meta title="Medical Coding Training in Ameerpet | ThoughtFlows Institute" description="Advance your career with ThoughtFlows Medical Coding Academy — professional medical coding training Ameerpet with practical learning and placement support." canonical="https://www.thoughtflows.in/Trusted-Medical-Coding-Ameerpet" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(ameerpetSchema)}</script>
      </Helmet>

      <HyderabadBanner />
      <LuxScope>
        <HyderabadAbout />
        <HyderabadFlex />
        <HyderabadCore />
        <HyderabadSticky />
        <HyderabadOnline />
        <HyderabadOnline2 />
        <HyderabadGetinTouch />
        {/* <HyderabadStudents /> */}
        <BranchVisitUs branchKey="ameerpet" />
        <HyderabadFAQ />
        <HyderabadTestimonial />
      </LuxScope>
    </>
  )
}

export default Hyderabad