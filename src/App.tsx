import { useState } from 'react';
import { Navbar } from './components/ui/Navbar';
import { HeroDashboard } from './components/sections/HeroDashboard';
import { SkillsVisualization } from './components/sections/SkillsVisualization';
import { ProjectGrid } from './components/sections/ProjectGrid';
import { DataPlayground } from './components/sections/DataPlayground';
import { DesignGallery } from './components/sections/DesignGallery';
import { ConceptHub } from './components/sections/ConceptHub';
import { AboutContact } from './components/sections/AboutContact';
import { ConceptModal } from './components/ui/ConceptModal';
import type { Concept } from './data/concepts';

const sectionBg = (alpha: number) => `rgba(250,245,228,${alpha})`;
const altBg = (alpha: number) => `rgba(240,232,208,${alpha})`;
const divStyle = (bg: string) => ({
  borderTop: '1px solid rgba(26,23,20,0.07)',
  background: bg,
});

function App() {
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);

  return (
    <div style={{ background: '#FAF5E4', color: '#1A1714', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* Fixed Navbar at top */}
      <Navbar />

      {/* Modal above everything */}
      <div style={{ position: 'relative', zIndex: 100 }}>
        <ConceptModal concept={selectedConcept} onClose={() => setSelectedConcept(null)} />
      </div>

      {/* Main content */}
      <main style={{ position: 'relative', zIndex: 10 }}>

        {/* Hero section — word map lives inside here as the right column */}
        <HeroDashboard onWordClick={setSelectedConcept} />

        <div id="skills" style={divStyle(altBg(0.55))}>
          <SkillsVisualization />
        </div>

        <div id="projects" style={divStyle(sectionBg(0.6))}>
          <ProjectGrid />
        </div>

        <div style={divStyle(altBg(0.6))}>
          <DataPlayground />
        </div>

        <div id="design" style={divStyle(sectionBg(0.65))}>
          <DesignGallery />
        </div>

        <div style={divStyle(altBg(0.65))}>
          <ConceptHub />
        </div>

        <div style={{ ...divStyle(sectionBg(0.75)), paddingBottom: '5rem' }}>
          <AboutContact />
        </div>

      </main>
    </div>
  );
}

export default App;
