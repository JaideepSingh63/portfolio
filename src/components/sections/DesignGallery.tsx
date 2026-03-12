import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Brush, Monitor, Megaphone } from 'lucide-react';
import { designs } from '../../data/designs';
import { GlassCard } from '../ui/GlassCard';
import { DesignToolsBackground } from './DesignToolsBackground';

const CATEGORIES = ['All', 'Social Media', 'Thumbnail', 'Marketing Banner'] as const;

function getCategoryIcon(cat: string) {
  switch (cat) {
    case 'Social Media': return <Monitor className="w-4 h-4" />;
    case 'Thumbnail': return <Brush className="w-4 h-4" />;
    case 'Marketing Banner': return <Megaphone className="w-4 h-4" />;
    default: return null;
  }
}

export function DesignGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const filtered = selectedCategory === 'All' ? designs : designs.filter(d => d.category === selectedCategory);

  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center overflow-hidden">
      <DesignToolsBackground />
      <div className="max-w-7xl w-full relative z-10">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
            style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
            <Palette className="w-4 h-4" /> Design Portfolio
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
            Creative Work
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: '#8A7E76' }}>
            Hover over any card to reveal tools and process. Browse by category below.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={selectedCategory === cat
                ? { background: '#C44534', color: '#FAF5E4', border: '1px solid #C44534', fontFamily: "'Space Mono', monospace" }
                : { background: '#F0E8D0', color: '#3D3530', border: '1px solid rgba(26,23,20,0.1)', fontFamily: "'Space Mono', monospace" }}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group"
              >
                <GlassCard className="overflow-hidden p-0 flex flex-col h-full">
                  {/* Preview: real image or gradient placeholder */}
                  <div className={`relative w-full h-56 bg-gradient-to-br ${item.gradient} flex items-center justify-center overflow-hidden`}>
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
                        <circle cx="50" cy="50" r="80" fill={item.colors[1]} opacity="0.5" />
                        <circle cx="350" cy="160" r="100" fill={item.colors[2] || item.colors[0]} opacity="0.4" />
                        <rect x="100" y="80" width="200" height="40" rx="20" fill={item.colors[1]} opacity="0.5" />
                      </svg>
                    )}
                    {/* Category badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full z-10"
                      style={{ background: 'rgba(250,245,228,0.9)', border: '1px solid rgba(26,23,20,0.1)', color: '#3D3530' }}>
                      {getCategoryIcon(item.category)} {item.category}
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 p-4"
                      style={{ background: 'rgba(250,245,228,0.92)', backdropFilter: 'blur(6px)' }}>
                      <p className="text-sm font-medium mb-3 text-center" style={{ color: '#1A1714' }}>{item.description}</p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {item.tools.map(tool => (
                          <span key={tool} className="text-xs px-2 py-0.5 rounded"
                            style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5 flex flex-col gap-3 mt-auto">
                    <h3 className="text-lg font-bold transition-colors duration-300 group-hover:text-red-700"
                      style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs tracking-wider" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>Palette</span>
                      <div className="flex gap-1.5">
                        {item.colors.map((color) => (
                          <div key={color} title={color} className="w-5 h-5 rounded-full cursor-pointer"
                            style={{ backgroundColor: color, border: '1px solid rgba(26,23,20,0.1)' }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
