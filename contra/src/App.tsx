import { useState } from 'react';
import { EditableLink } from './types/portfolio';
import { PortfolioProvider } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { Footer } from './components/Footer';
import { PlaceholderModal } from './components/PlaceholderModal';

export function App() {
  const [placeholderLink, setPlaceholderLink] = useState<EditableLink | null>(null);

  return (
    <PortfolioProvider>
      <div className="relative min-h-screen bg-[#F5F2EB] text-[#141413]">
        <div className="paper-grain pointer-events-none fixed inset-0 z-30" aria-hidden="true" />

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <CaseStudiesSection />
        </main>

        <Footer onOpenLink={setPlaceholderLink} />

        <PlaceholderModal
          link={placeholderLink}
          onClose={() => setPlaceholderLink(null)}
        />
      </div>
    </PortfolioProvider>
  );
}

export default App;
