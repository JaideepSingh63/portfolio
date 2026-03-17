import { useState } from 'react';
import { Navbar } from './components/ui/Navbar';
import { HeroDashboard } from './components/sections/HeroDashboard';
import { About } from './components/sections/About';
import { SkillsVisualization } from './components/sections/SkillsVisualization';
import { Certifications } from './components/sections/Certifications';
import { ProjectGrid } from './components/sections/ProjectGrid';
import { DataPlayground } from './components/sections/DataPlayground';
import { DesignGallery } from './components/sections/DesignGallery';
import { ConceptHub } from './components/sections/ConceptHub';
import { Contact } from './components/sections/Contact';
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
      <Navbar />
      <div style={{ position: 'relative', zIndex: 100 }}>
        <ConceptModal concept={selectedConcept} onClose={() => setSelectedConcept(null)} />
      </div>

      <main style={{ position: 'relative', zIndex: 10 }}>
        {/* 1. Home */}
        <HeroDashboard onWordClick={setSelectedConcept} />

        {/* 2. About */}
        <div style={divStyle(altBg(0.55))}>
          <About />
        </div>

        {/* 3. Skills */}
        <div id="skills" style={divStyle(sectionBg(0.6))}>
          <SkillsVisualization />
        </div>

        {/* 4. Certifications */}
        <div id="certifications" style={divStyle(altBg(0.6))}>
          <Certifications />
        </div>

        {/* 5. Work (Projects) */}
        <div id="projects" style={divStyle(sectionBg(0.65))}>
          <ProjectGrid />
        </div>

        {/* 6. Data Playground */}
        <div style={divStyle(altBg(0.65))}>
          <DataPlayground />
        </div>

        {/* 7. Design */}
        <div id="design" style={divStyle(sectionBg(0.7))}>
          <DesignGallery />
        </div>

        {/* 8. Concept Hub */}
        <div style={divStyle(altBg(0.7))}>
          <ConceptHub />
        </div>

        {/* 9. Contact */}
        <div style={{ ...divStyle(sectionBg(0.75)), paddingBottom: '5rem' }}>
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
