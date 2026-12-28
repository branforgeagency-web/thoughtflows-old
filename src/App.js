import './Blog/Blog.css';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'slick-carousel/slick/slick.css';
import Header from './Header';
// import Header1 from './header1';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './Home/Home';
import About from './About/About';
import Blog from './Blog/Blog';
import Blog4 from './Blog/Blog4';
import Blog5 from './Blog/Blog5';
import Blog6 from './Blog/Blog6';
import Blog7 from './Blog/Blog7';
import Contact from './Contact/Contact';
import Footer from './Footer';
import Career from './Career/Career';
import CPC from './Courses/CPC';
import Blog1 from "../src/Blog/Blog1"
import Blog2 from "../src/Blog/Blog2"
import Blog3 from "../src/Blog/Blog3"
import Blog8 from "../src/Blog/Blog8"
import Blog9 from "./Blog/Blog9";
import Blog10 from "./Blog/Blog10";
import Blog11 from "./Blog/Blog11";
import Blog12 from "./Blog/Blog12";
import Blog13 from "./Blog/Blog13";
import Blog14 from "./Blog/Blog14";
import Blog15 from "./Blog/Blog15";
import Blog16 from "./Blog/Blog16";
import Blog17 from "./Blog/Blog17";
import CIC from './Courses/CIC';
import COC from './Courses/COC';
import CPMA from './Courses/CPMA';
import CRC from './Courses/CRC';
import Surgery from './Courses/Surgery';
import ED from './Courses/ED';
import EM from './Courses/EM';
import CO from './Courses/ClinicalOrder';
import Radio from './Courses/Radio';
import Anesesthesia from './Courses/Anesesthesia';
import CbeBranch1 from './Branches/CbeBranch1';
import TirupathiBranch from './Branches/TirupathiBranch';
import Admin from './Admin/Admin';
import CbeBranch2 from './Branches/CbeBranch2';
import CbeBranch3 from './Branches/CbeBranch3';
import Kochi from './Branches/Kochi';
import Trivandrum from './Branches/Trivandrum';
import Hyderabad from './Branches/Hyderabad';
import Vizag from './Branches/Vizag';
import TrichyBranches from './Branches/TrichyBranches';
import NotFound from './NotFound';
import IpDrug from './Courses/IpDrug';
import CCS from './Courses/CCS';
import RHIA from './Courses/RHIA';
import RHIT from './Courses/RHIT';
import HIM from './Courses/HIM';
import CSS from './Courses/CSSP';
import CPB from './Courses/CPB';
import CEDC from './Courses/CEDC';
import CEMC from './Courses/CEMC';
import CDEO from './Courses/CDEO';
import CDEI from './Courses/CDEI';
import CPPM from './Courses/CPPM';
import HCC from './Courses/HCC';
import IVR from './Courses/IVR';
import CDI from './Courses/CDI';
import RCM from './Courses/RCM';
import RCMSaudiArabia from './Courses/RCMSaudiArabia';
import CIRCC from './Courses/CIRCC';
import CHCB from './Courses/CHCB';
import Hyderabad2 from './Branches/Hyderabad2';
import Salem from "./Branches/Salem";
import Kolhapur from './Branches/Kolhapur';
import Pune from './Branches/Pune';
import Theni from './Branches/Theni';
import CoimbatoreLanding from './Branches/CoimbatoreLanding';
import ChennaiLanding from './Branches/ChennaiLanding';
import BangaloreLanding from './Branches/BangaloreLanding';
import KeralaLanding from './Branches/KeralaLanding';
import HyderabadLanding from './Branches/HyderabadLanding';
import MaharashtraLanding from './Branches/MaharashtraLanding';
import TeamHierarchy from './Ourteam/TeamHierarchy';
import { PopupProvider } from './context/PopupContext';
import RegisterPopupForm from './Forms/RegisterPopupForm';
import FloatingIcons from './FloatingIcons';
import Placements from './Placements/Placements';
import YearlyPlacementList from './Placements/YearlyPlacementList';
import Gallery from './Gallery/Gallery';


function AppContent() {
  const location = useLocation();
  const isBlogRoute = location.pathname.startsWith('/blog') ||
    location.pathname.startsWith('/fy-2027') ||
    location.pathname.startsWith('/best-medical-coding-course-in-india') ||
    location.pathname.startsWith('/medical-coding-course-in-tamilnadu') ||
    location.pathname.startsWith('/aapc-ceus') ||
    location.pathname.startsWith('/best-medical-coding-course-in-chennai');
  const hideHeaderFooter = false;

  // Reset scroll on route change (SPA navigation keeps the previous scroll position otherwise)
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <>
      {/* Site-wide fallback; each page's <Meta> overrides it */}
      <Helmet>
        <title>Medical Coding Course & Training | ThoughtFlows Academy</title>
        <meta name="description" content="Get expert medical coding training at the best academy for comprehensive coaching. Start your career today!" />
      </Helmet>
      {!hideHeaderFooter && <Header />}
      {!hideHeaderFooter && <FloatingIcons />}
      <div className={isBlogRoute ? "blog-theme-scope" : ""}>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path='/career' element={<Career />} />
        <Route path='/ourteam' element={<TeamHierarchy />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/what-is-medical-coding-complete-guide-for-beginners-thoughtflows" element={<Blog1 />} />
        <Route path="/blog/why-medical-coding-is-the-backbone-of-the-healthcare-industry" element={<Blog2 />} />
        <Route path="/blog/top-5-medical-coding-mistakes-and-how-to-avoid-them-for-a-successful-career" element={<Blog3 />} />
        <Route path="/blog/how-to-prepare-for-the-cpc-exam-expert-tips-and-strategies-for-success" element={<Blog4 />} />
        <Route path="/blog/exploring-icd10cm-key-changes-you-need-to-know-for-accurate-medical-coding" element={<Blog5 />} />
        <Route path="/blog/the-role-of-medical-coders-in-modern-healthcare-essential-insights" element={<Blog6 />} />
        <Route path="/blog/medical-coding-career-path-opportunities-and-growth-in-healthcare" element={<Blog7 />} />
        <Route path="/blog/vetri-108-free-medical-coding-scholarships" element={<Blog8 />} />
        <Route path="/blog/artificial-intelligence-in-medical-coding-a-beginners-guide" element={<Blog9 />} />
        <Route path="/blog/certified-ai-medical-coder" element={<Blog10 />} />
        {/* <Route path="/certified-ai-medical-coder" element={<Blog10 />} /> */}
        <Route path="/blog/fy-2027-icd-10-cm-updates" element={<Blog11 />} />
        <Route path="/fy-2027-icd-10-cm-updates" element={<Blog11 />} />
        <Route path="/fy-2027-icd-10-cm-updates/" element={<Blog11 />} />
        <Route path="/blog/best-medical-coding-course-in-india" element={<Blog12 />} />
        <Route path="/best-medical-coding-course-in-india" element={<Blog12 />} />
        <Route path="/best-medical-coding-course-in-india/" element={<Blog12 />} />
        <Route path="/blog/best-medical-coding-course-in-india-fees-duration" element={<Blog12 />} />
        {/* <Route path="/medical-coding-course-in-tamilnadu" element={<Blog13 />} />
        <Route path="/medical-coding-course-in-tamilnadu/" element={<Blog13 />} /> */}
        <Route path="/blog/medical-coding-course-in-tamilnadu" element={<Blog13 />} />
        <Route path="/blog/aapc-ceus" element={<Blog14 />} />
        <Route path="/blog/aapc-ceus/" element={<Blog14 />} />
        <Route path="/medical-coding-franchise-india" element={<Blog15 />} />
        <Route path="/medical-coding-franchise-india/" element={<Blog15 />} />
        <Route path="/best-medical-coding-course-in-chennai" element={<Blog16 />} />
        <Route path="/best-medical-coding-course-in-chennai/" element={<Blog16 />} />
        <Route path="/blog/best-medical-coding-course-in-chennai" element={<Blog16 />} />
        <Route path="/blog/best-medical-coding-course-in-chennai/" element={<Blog16 />} />
        <Route path="/blog/medical-coding-companies-in-bangalore" element={<Blog17 />} />
        <Route path="/blog/medical-coding-companies-in-bangalore/" element={<Blog17 />} />
        <Route path="/aapc-ceus" element={<Blog14 />} />
        <Route path="/aapc-ceus/" element={<Blog14 />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cpc" element={<CPC />} />
        <Route path="/cic" element={<CIC />} />
        <Route path="/coc" element={<COC />} />
        <Route path='/cpma' element={<CPMA />} />
        <Route path='/crc' element={<CRC />} />
        <Route path='/surgery' element={<Surgery />} />
        <Route path='/ed' element={<ED />} />
        <Route path='/em' element={<EM />} />
        <Route path='/ccc' element={<CO />} />
        <Route path='/him' element={<HIM />} />
        <Route path='/radiology' element={<Radio />} />
        <Route path='/anesesthesia' element={<Anesesthesia />} />
        <Route path='/anesthesia' element={<Navigate to="/anesesthesia" replace />} />
        <Route path='/home' element={<Navigate to="/" replace />} />
        <Route path='/medical-coding-training-coimbatore' element={<CoimbatoreLanding />} />
        <Route path='/medical-coding-training-coimbatore/' element={<CoimbatoreLanding />} />
        <Route path='/medical-coding-institute-in-chennai' element={<ChennaiLanding />} />
        <Route path='/medical-coding-institute-in-chennai/' element={<ChennaiLanding />} />
        <Route path='/medical-coding-course-bangalore' element={<BangaloreLanding />} />
        <Route path='/medical-coding-course-bangalore/' element={<BangaloreLanding />} />
        <Route path='/medical-coding-course-bangalore-online' element={<Navigate to="/medical-coding-course-bangalore" replace />} />
        <Route path='/bengaluru' element={<Navigate to="/medical-coding-course-bangalore" replace />} />
        <Route path='/coimbatore' element={<Navigate to="/medical-coding-training-coimbatore" replace />} />
        <Route path='/coimbatore/' element={<Navigate to="/medical-coding-training-coimbatore" replace />} />
        <Route path='/medical-coding-course-coimbatore' element={<Navigate to="/medical-coding-training-coimbatore" replace />} />
        <Route path='/medical-coding-course-coimbatore/' element={<Navigate to="/medical-coding-training-coimbatore" replace />} />
        <Route path='/kerala' element={<KeralaLanding />} />
        <Route path='/medical-coding-course-kerala' element={<Navigate to="/kerala" replace />} />
        <Route path='/hyderabad' element={<HyderabadLanding />} />
        <Route path='/medical-coding-course-hyderabad' element={<Navigate to="/hyderabad" replace />} />
        <Route path='/maharashtra' element={<MaharashtraLanding />} />
        <Route path='/medical-coding-course-maharashtra' element={<Navigate to="/maharashtra" replace />} />
        <Route path='/medical-coding-institute-saravanampatti-coimbatore' element={<CbeBranch1 />} />
        <Route path='/medical-coding-institute-saravanampatti-coimbatore/' element={<CbeBranch1 />} />
        <Route path='/Top-Medical-Coding-Training-Saravanampatti' element={<Navigate to="/medical-coding-institute-saravanampatti-coimbatore" replace />} />
        <Route path='/Top-Medical-Coding-Training-Saravanampatti/' element={<Navigate to="/medical-coding-institute-saravanampatti-coimbatore" replace />} />
        <Route path='/medical-coding-course-in-saravanampatti' element={<Navigate to="/medical-coding-institute-saravanampatti-coimbatore" replace />} />
        <Route path='/medical-coding-course-in-saravanampatti/' element={<Navigate to="/medical-coding-institute-saravanampatti-coimbatore" replace />} />
        <Route path='/saravanampatti' element={<Navigate to="/medical-coding-institute-saravanampatti-coimbatore" replace />} />
        <Route path='/saravanampatti/' element={<Navigate to="/medical-coding-institute-saravanampatti-coimbatore" replace />} />
        <Route path='/medical-coding-classes-hopes-coimbatore' element={<CbeBranch2 />} />
        <Route path='/medical-coding-classes-hopes-coimbatore/' element={<CbeBranch2 />} />
        <Route path='/Medical-Coding-Excellence-at-Hopes' element={<Navigate to="/medical-coding-classes-hopes-coimbatore" replace />} />
        <Route path='/Medical-Coding-Excellence-at-Hopes/' element={<Navigate to="/medical-coding-classes-hopes-coimbatore" replace />} />
        <Route path='/medical-coding-academy-in-hopes' element={<Navigate to="/medical-coding-classes-hopes-coimbatore" replace />} />
        <Route path='/medical-coding-academy-in-hopes/' element={<Navigate to="/medical-coding-classes-hopes-coimbatore" replace />} />
        <Route path='/hopes' element={<Navigate to="/medical-coding-classes-hopes-coimbatore" replace />} />
        <Route path='/hopes/' element={<Navigate to="/medical-coding-classes-hopes-coimbatore" replace />} />
        <Route path='/medical-coding-course-gandhipuram-coimbatore' element={<CbeBranch3 />} />
        <Route path='/medical-coding-course-gandhipuram-coimbatore/' element={<CbeBranch3 />} />
        <Route path='/Premier-Medical-Coding-Institute-Gandhipuram' element={<Navigate to="/medical-coding-course-gandhipuram-coimbatore" replace />} />
        <Route path='/Premier-Medical-Coding-Institute-Gandhipuram/' element={<Navigate to="/medical-coding-course-gandhipuram-coimbatore" replace />} />
        <Route path='/medical-coding-academy-gandhipuram' element={<Navigate to="/medical-coding-course-gandhipuram-coimbatore" replace />} />
        <Route path='/medical-coding-academy-gandhipuram/' element={<Navigate to="/medical-coding-course-gandhipuram-coimbatore" replace />} />
        <Route path='/gandhipuram' element={<Navigate to="/medical-coding-course-gandhipuram-coimbatore" replace />} />
        <Route path='/gandhipuram/' element={<Navigate to="/medical-coding-course-gandhipuram-coimbatore" replace />} />
        <Route path='/Expert-Medical-Coding-Tirupathi' element={<TirupathiBranch />} />
        <Route path='/admin' element={<Admin />} />
        <Route path='/Medical-Coding-Academy-Kochi' element={<Kochi />} />
        <Route path='/Advanced-Medical-Coding-Tiruvandrum' element={<Trivandrum />} />
        <Route path='/Future-Ready-Medical-Coding-Salem' element={<Salem />} />
        <Route path='/Trusted-Medical-Coding-Ameerpet' element={<Hyderabad />} />
        <Route path='/Professional-Medical-Coding-Dilsukhnagar' element={<Hyderabad2 />} />
        <Route path='/Innovative-Medical-Coding-Vizag' element={<Vizag />} />
        <Route path='/Career-Focused-Medical-Coding-Trichy' element={<TrichyBranches />} />
        <Route path='/Medical-Coding-Training-Kolhapur' element={<Kolhapur />} />
        <Route path='/kolhapur' element={<Navigate to="/Medical-Coding-Training-Kolhapur" replace />} />
        <Route path='/medical-coding-course-pune' element={<Pune />} />
        <Route path='/medical-coding-course-pune/' element={<Pune />} />
        <Route path='/Advanced-Medical-Coding-Pune' element={<Navigate to="/medical-coding-course-pune" replace />} />
        <Route path='/pune' element={<Navigate to="/medical-coding-course-pune" replace />} />
        <Route path='/medical-coding-course-theni' element={<Theni />} />
        <Route path='/theni' element={<Navigate to="/medical-coding-course-theni" replace />} />
        <Route path='/ip-drg' element={<IpDrug />} />
        <Route path='/ccs' element={<CCS />} />
        <Route path='/ccs-p' element={<CSS />} />
        <Route path='/rhia' element={<RHIA />} />
        <Route path='/rhit' element={<RHIT />} />
        <Route path='/cpb' element={<CPB />} />
        <Route path='/cedc' element={<CEDC />} />
        <Route path='/cemc' element={<CEMC />} />
        <Route path='/cdeo' element={<CDEO />} />
        <Route path='/cdei' element={<CDEI />} />
        <Route path='/cppm' element={<CPPM />} />
        <Route path='/hcc' element={<HCC />} />
        <Route path='/ivr' element={<IVR />} />
        <Route path='/cdi' element={<CDI />} />
        <Route path='/revenue-cycle-management-course' element={<RCM />} />
        <Route path='/revenue-cycle-management-course/' element={<RCM />} />
        <Route path='/rcm-training-in-saudi-arabia' element={<RCMSaudiArabia />} />
        <Route path='/rcm-training-in-saudi-arabia/' element={<RCMSaudiArabia />} />
        <Route path='/circc' element={<CIRCC />} />
        <Route path='/chcb' element={<CHCB />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/placements" element={<Placements />} />
        <Route path="/placements/:year" element={<YearlyPlacementList />} />
        <Route path="/ai-medical-coding" element={<Navigate to="/" replace />} />
        <Route path="/ai-powered-medical-coding" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </div>
      {!hideHeaderFooter && <Footer />}
      <RegisterPopupForm />
    </>
  );
}

function App() {
  return (
    <PopupProvider>
      <Router>
        <AppContent />
      </Router>
    </PopupProvider>
  );
}

export default App;
