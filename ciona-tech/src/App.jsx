import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

// Placeholder components for other pages
const About = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">About Ciona Tech</h1><p className="text-xl text-text-secondary">Our story, mission, and team content goes here.</p></div>;
const Services = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">Our Services</h1><p className="text-xl text-text-secondary">Comprehensive digital marketing services content.</p></div>;
const ServiceDetail = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">Service Details</h1><p className="text-xl text-text-secondary">Individual service page content.</p></div>;
const CaseStudies = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">Case Studies</h1><p className="text-xl text-text-secondary">Success stories and results.</p></div>;
const Blog = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">Blog</h1><p className="text-xl text-text-secondary">Latest insights and articles.</p></div>;
const Contact = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">Contact Us</h1><p className="text-xl text-text-secondary">Get in touch with our team.</p></div>;
const FreeAudit = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">Free Digital Audit</h1><p className="text-xl text-text-secondary">Comprehensive audit form and analysis.</p></div>;
const USAMap = () => <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto"><h1 className="text-5xl font-bold mb-8">Service Areas Map</h1><p className="text-xl text-text-secondary">Interactive USA map with testimonials.</p></div>;
const PrivacyPolicy = () => <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto"><h1 className="text-4xl font-bold mb-8">Privacy Policy</h1><p className="text-text-secondary">Privacy policy content.</p></div>;
const Terms = () => <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto"><h1 className="text-4xl font-bold mb-8">Terms of Service</h1><p className="text-text-secondary">Terms and conditions content.</p></div>;

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/free-audit" element={<FreeAudit />} />
            <Route path="/usa-map" element={<USAMap />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
