import { motion } from 'framer-motion';
import { useState } from 'react';
import { BookOpen, TrendingUp } from 'lucide-react';
import { concepts } from '../../data/concepts';
import type { Concept } from '../../data/concepts';
import { GlassCard } from '../ui/GlassCard';
import { ConceptModal } from '../ui/ConceptModal';

const BLOG_CONCEPT_IDS = ['kpi', 'regression', 'clustering', 'abtesting', 'nn', 'forecasting'];

export function ConceptHub() {
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Show featured 6 initially, then all 26 on expansion
  const displayedConcepts = isExpanded ? concepts : concepts.filter(c => BLOG_CONCEPT_IDS.includes(c.id));
  const remainingCount = concepts.length - BLOG_CONCEPT_IDS.length;

  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center">
      <div className="max-w-7xl w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
            style={{ background: '#F0E8D0', border: '1px solid rgba(27,122,110,0.2)', color: '#1B7A6E', fontFamily: "'Space Mono', monospace" }}>
            <BookOpen className="w-4 h-4" /> Knowledge Hub
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
            Data Science Concepts
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: '#8A7E76' }}>
            A curated library of technical methodologies, strategic frameworks, and real-world AI applications.
          </p>
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedConcepts.map((concept, index) => (
            <motion.div 
              layout
              key={concept.id} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: isExpanded ? 0 : index * 0.05 }}
              onClick={() => setSelectedConcept(concept)}
              className="cursor-pointer"
            >
              <GlassCard className="flex flex-col gap-4 h-full group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1" style={{ background: '#FAF5E4' }}>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl" style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)' }}>
                    <TrendingUp className="w-6 h-6" style={{ color: concept.visualType === 'line' || concept.visualType === 'network' || concept.visualType === 'pie' ? '#C44534' : '#1B7A6E' }} />
                  </div>
                  <span className="text-xs tracking-widest uppercase" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>Data Science</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-[#C44534] transition-colors duration-300"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                    {concept.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-2" style={{ color: '#3D3530' }}>
                    {concept.explanation}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xs font-mono px-2.5 py-1 rounded"
                    style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
                    #{concept.word.replace(/\s+/g, '').toLowerCase()}
                  </span>
                  <button className="text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all duration-300" style={{ color: '#1B7A6E' }}>
                    Read deep-dive <BookOpen className="w-3 h-3" />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {!isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 flex justify-center"
          >
            <button
              onClick={() => setIsExpanded(true)}
              className="group relative px-10 py-5 rounded-xl font-bold tracking-[0.2em] uppercase overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: '#1A1714', color: '#F0E8D0', fontFamily: "'Space Mono', monospace", fontSize: '0.85rem' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#C44534] to-[#1B7A6E] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C44534] animate-pulse" />
                Explore {remainingCount}+ More Concepts
              </div>
            </button>
          </motion.div>
        )}

        <ConceptModal concept={selectedConcept} onClose={() => setSelectedConcept(null)} />
      </div>
    </section>
  );
}
