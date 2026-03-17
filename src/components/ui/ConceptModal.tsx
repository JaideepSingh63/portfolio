import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Network, BarChart2, FlaskConical, Target, CheckCircle2, Lightbulb } from 'lucide-react';
import type { Concept } from '../../data/concepts';
import { GlassCard } from './GlassCard';

interface Props {
  concept: Concept | null;
  onClose: () => void;
}

function getConceptIcon(visualType?: string, size: string = "w-10 h-10") {
  const iconClass = size;
  switch (visualType) {
    case 'line': return <TrendingUp className={iconClass} style={{ color: '#C44534' }} />;
    case 'scatter': return <BarChart2 className={iconClass} style={{ color: '#1B7A6E' }} />;
    case 'network': return <Network className={iconClass} style={{ color: '#C44534' }} />;
    case 'bar': return <BarChart2 className={iconClass} style={{ color: '#1B7A6E' }} />;
    case 'pie': return <Target className={iconClass} style={{ color: '#C44534' }} />;
    default: return <FlaskConical className={iconClass} style={{ color: '#8A7E76' }} />;
  }
}

export function ConceptModal({ concept, onClose }: Props) {
  useEffect(() => {
    if (concept) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [concept]);

  return (
    <AnimatePresence>
      {concept && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-[#1A1714]/60 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-x-0 md:top-[15%] md:bottom-auto md:max-w-3xl md:mx-auto z-[101] overflow-hidden"
          >
            <GlassCard className="h-full md:h-auto overflow-y-auto max-h-[85vh] p-0 border-none shadow-2xl" style={{ background: '#FAF5E4' }}>
              <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-[rgba(26,23,20,0.05)] bg-[#FAF5E4]/80 backdrop-blur-lg">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl" style={{ background: '#F0E8D0' }}>
                    {getConceptIcon(concept.visualType, "w-8 h-8")}
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase block mb-1" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>Concept Deep-Dive</span>
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', fontSize: '1.8rem', letterSpacing: '0.02em', lineHeight: 1 }}>{concept.title}</h3>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-black/5 transition-colors"
                >
                  <X className="w-6 h-6" style={{ color: '#1A1714' }} />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Detailed Description */}
                <div className="space-y-4">
                  <p className="text-xl font-medium leading-relaxed italic" style={{ color: '#1A1714' }}>
                    {concept.explanation}
                  </p>
                  {concept.detailedDescription && (
                    <p className="text-lg leading-relaxed pt-2" style={{ color: '#3D3530' }}>
                      {concept.detailedDescription}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Key Takeaways */}
                  {concept.keyTakeaways && (
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest" style={{ color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
                        <CheckCircle2 className="w-4 h-4" /> Key Takeaways
                      </h4>
                      <ul className="space-y-3">
                        {concept.keyTakeaways.map((tk, i) => (
                          <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: '#3D3530' }}>
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#C44534' }} />
                            {tk}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Use Cases */}
                  {concept.useCases && (
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest" style={{ color: '#1B7A6E', fontFamily: "'Space Mono', monospace" }}>
                        <Lightbulb className="w-4 h-4" /> Strategic Use Cases
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {concept.useCases.map((uc, i) => (
                          <div key={i} className="px-3 py-1.5 rounded-lg text-xs" style={{ background: '#F0E8D0', border: '1px solid rgba(27,122,110,0.1)', color: '#1B7A6E' }}>
                            {uc}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
