import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import PracticeAreasSection from "@/components/PracticeAreasSection";
import Footer from "@/components/Footer";

const LegalSolutions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Update page title
    document.title = "Comprehensive Legal Solutions | Bardhar & Bardhar Associates";
  }, []);

  const handleNavigate = (section: string) => {
    // Navigate back to home page with section
    window.location.href = `/#${section}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeSection="practice" onNavigate={handleNavigate} />
      
      <main className="pt-20">
        <PracticeAreasSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default LegalSolutions;
