import { motion } from 'framer-motion';
import { Database, Github, ExternalLink, Linkedin, Activity, Network, BarChart3, Binary } from 'lucide-react';
import { projects } from '../../data/projects';
import { GlassCard } from '../ui/GlassCard';

function getCategoryIcon(category: string) {
  switch (category) {
    case 'ML': return <Network className="w-5 h-5" style={{ color: '#1B7A6E' }} />;
    case 'Data Analysis': return <Activity className="w-5 h-5" style={{ color: '#C44534' }} />;
    case 'Data Engineering': return <Binary className="w-5 h-5" style={{ color: '#8A7E76' }} />;
    case 'BI': return <BarChart3 className="w-5 h-5" style={{ color: '#2A4A7F' }} />;
    default: return <Database className="w-5 h-5" style={{ color: '#C44534' }} />;
  }
}

export function ProjectGrid() {
  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center">
      <div className="max-w-7xl w-full">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
            style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
            <Database className="w-4 h-4" /> Data Science
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
            Featured Projects
          </h2>
          <p className="max-w-2xl mx-auto text-lg" style={{ color: '#8A7E76' }}>
            A selection of my recent analytical work, machine learning models, and interactive dashboards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col group transition-shadow duration-300 hover:shadow-lg overflow-hidden p-0">
                {project.imageUrl && (
                  <div className="relative w-full h-48 overflow-hidden">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1714]/40 to-transparent" />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)' }}>
                      {getCategoryIcon(project.category)}
                    </div>
                    <span className="text-sm tracking-wider" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>
                      {project.category}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" style={{ color: '#8A7E76' }} className="hover:opacity-70 transition-opacity">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" style={{ color: '#C44534' }} className="hover:opacity-70 transition-opacity">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    {project.linkedinUrl && (
                      <a href={project.linkedinUrl} target="_blank" rel="noreferrer" style={{ color: '#0077b5' }} className="hover:opacity-70 transition-opacity">
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-red-700 transition-colors duration-300"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>
                  {project.title}
                </h3>

                <p className="leading-relaxed mb-6 flex-grow" style={{ color: '#3D3530' }}>
                  {project.description}
                </p>

                <div className="flex items-center gap-2 text-sm w-fit px-3 py-1.5 rounded-md mb-6"
                  style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)', color: '#3D3530', fontFamily: "'Space Mono', monospace" }}>
                  <Database className="w-4 h-4" style={{ color: '#C44534' }} />
                  <span>{project.datasetSize}</span>
                </div>

                <div className="pt-4 mb-6" style={{ borderTop: '1px solid rgba(26,23,20,0.08)' }}>
                  <span className="text-xs uppercase tracking-widest font-bold block mb-3" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>
                    Key Insights
                  </span>
                  <ul className="space-y-2">
                    {project.insights.map((insight, i) => (
                      <li key={i} className="text-sm flex items-start gap-2" style={{ color: '#3D3530' }}>
                        <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#C44534' }} />
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tools.map((tool) => (
                    <span key={tool} className="text-xs px-2.5 py-1 rounded"
                      style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
