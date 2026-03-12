import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Network, BarChart2, PieChart, TrendingUp, ScatterChart } from 'lucide-react';
import type { Concept } from '../../data/concepts';

interface Props {
  concept: Concept | null;
  onClose: () => void;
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

  if (!concept) return null;

  const renderIcon = () => {
    switch (concept.visualType) {
      case 'bar': return <BarChart2 className="w-10 h-10" style={{ color: '#C44534' }} />;
      case 'pie': return <PieChart className="w-10 h-10" style={{ color: '#C44534' }} />;
      case 'line': return <TrendingUp className="w-10 h-10" style={{ color: '#C44534' }} />;
      case 'scatter': return <ScatterChart className="w-10 h-10" style={{ color: '#1B7A6E' }} />;
      case 'network': return <Network className="w-10 h-10" style={{ color: '#1B7A6E' }} />;
      default: return (
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold" style={{ background: '#C44534', color: '#FAF5E4', fontFamily: "'Bebas Neue', sans-serif" }}>
          {concept.word.charAt(0)}
        </div>
      );
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 flex items-center justify-center p-4"
        style={{ background: 'rgba(26, 23, 20, 0.4)', backdropFilter: 'blur(4px)', zIndex: 100 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl p-8"
          style={{
            background: '#FAF5E4',
            border: '1px solid rgba(26,23,20,0.12)',
            boxShadow: '0 24px 60px rgba(26,23,20,0.2)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Terracotta accent bar at top */}
          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: '#C44534' }} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full transition-colors"
            style={{ color: '#8A7E76' }}
          >
            <X size={20} />
          </button>

          <div className="flex flex-col gap-6 mt-2">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl" style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)' }}>
                {renderIcon()}
              </div>
              <div>
                <span className="text-xs font-bold tracking-widest uppercase block mb-1" style={{ color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
                  Concept
                </span>
                <h2 className="text-2xl font-bold" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                  {concept.title}
                </h2>
              </div>
            </div>

            <p className="leading-relaxed text-lg" style={{ color: '#3D3530' }}>
              {concept.explanation}
            </p>

            <button
              onClick={onClose}
              className="w-full py-3 px-6 rounded-lg font-semibold tracking-wide transition-all"
              style={{ background: '#C44534', color: '#FAF5E4', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', fontSize: '1.1rem' }}
            >
              Got It
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
