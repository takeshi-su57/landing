import { AgentsSection } from './components/landing/AgentsSection';
import { Footer } from './components/landing/Footer';
import { HeroSection } from './components/landing/HeroSection';
import { LabNotesSection } from './components/landing/LabNotesSection';
import { LiveSection } from './components/landing/LiveSection';
import { usePointerDepth, useScrollReveal } from './components/landing/motion';
import { Navbar } from './components/landing/Navbar';
import { PitchSection } from './components/landing/PitchSection';
import { PlatformSection } from './components/landing/PlatformSection';
import { ProductSection } from './components/landing/ProductSection';
import { ProofSection } from './components/landing/ProofSection';
import { StatsSection } from './components/landing/StatsSection';

export function App() {
  useScrollReveal();
  usePointerDepth();

  return (
    <div id="top" className="backdrop">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <PitchSection />
        <ProductSection />
        <ProofSection />
        <LiveSection />
        <LabNotesSection />
        <StatsSection />
        <AgentsSection />
        <PlatformSection />
      </main>
      <Footer />
    </div>
  );
}
