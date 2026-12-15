import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import ProcessSection from './components/ProcessSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import { CASE_STUDIES } from './data/portfolio';

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F4F5] grain-overlay">
      <Navbar />
      <main>
        <Hero />
        <WorkSection onSelectStudy={setSelectedStudy} />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />

      <CaseStudyModal
        study={selectedStudy}
        allStudies={CASE_STUDIES}
        onClose={() => setSelectedStudy(null)}
        onSelectStudy={setSelectedStudy}
      />
    </div>
  );
}
