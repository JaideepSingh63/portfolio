import { motion } from 'framer-motion';
import { BookOpen, TrendingUp, Network, BarChart2, FlaskConical, Target } from 'lucide-react';
import { concepts } from '../../data/concepts';
import { GlassCard } from '../ui/GlassCard';

const BLOG_CONCEPT_IDS = ['kpi', 'regression', 'clustering', 'abtesting', 'nn', 'forecasting'];

function getConceptIcon(visualType?: string) {
  switch (visualType) {
    case 'line': return <TrendingUp className="w-6 h-6" style={{ color: '#C44534' }} />;
    case 'scatter': return <BarChart2 className="w-6 h-6" style={{ color: '#1B7A6E' }} />;
    case 'network': return <Network className="w-6 h-6" style={{ color: '#C44534' }} />;
    case 'bar': return <BarChart2 className="w-6 h-6" style={{ color: '#1B7A6E' }} />;
    case 'pie': return <Target className="w-6 h-6" style={{ color: '#C44534' }} />;
    default: return <FlaskConical className="w-6 h-6" style={{ color: '#8A7E76' }} />;
  }
}

export function ConceptHub() {
  const featuredConcepts = concepts.filter(c => BLOG_CONCEPT_IDS.includes(c.id));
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
            These are the same concepts floating in the background — click any to learn more.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredConcepts.map((concept, index) => (
            <motion.div key={concept.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <GlassCard className="flex flex-col gap-4 h-full group">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl" style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)' }}>
                    {getConceptIcon(concept.visualType)}
                  </div>
                  <span className="text-xs tracking-widest uppercase" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>Data Science</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-red-700 transition-colors duration-300"
                    style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                    {concept.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-3" style={{ color: '#3D3530' }}>
                    {concept.explanation}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xs font-mono px-2.5 py-1 rounded"
                    style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
                    #{concept.word.replace(/\s+/g, '').toLowerCase()}
                  </span>
                  <button className="text-xs flex items-center gap-1 hover:opacity-70 transition-opacity" style={{ color: '#8A7E76' }}>
                    <BookOpen className="w-3 h-3" /> Read more
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
