import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { BackgroundWordMap } from './BackgroundWordMap';
import type { Concept } from '../../data/concepts';

interface Props {
  onWordClick: (concept: Concept) => void;
}

export function HeroDashboard({ onWordClick }: Props) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '5rem' }}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 min-h-screen">

        {/* LEFT: Photo + Name & Text */}
        <div className="flex flex-col justify-center px-8 md:px-14 lg:px-16 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Photo + Name side by side */}
            <div className="flex items-center gap-8 mb-6">
              {/* Profile Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  width: 'clamp(100px, 14vw, 160px)',
                  height: 'clamp(120px, 17vw, 190px)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: '2px solid rgba(196,69,52,0.25)',
                  boxShadow: '6px 8px 32px rgba(26,23,20,0.15)',
                  transform: 'rotate(-3deg)', // Slight inclination as requested
                }}
              >
                <img
                  src="/profile.jpg"
                  alt="Jaideep Singh"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                  }}
                />
              </motion.div>

              {/* Name */}
              <h1
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(4rem, 10vw, 8rem)',
                  letterSpacing: '0.02em',
                  lineHeight: 0.92,
                  color: '#1A1714',
                  margin: 0,
                }}
              >
                Jaideep<br />Singh
              </h1>
            </div>

            {/* Roles */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
              {['Data Analyst', 'Data Science Student', 'Graphic Designer'].map((role, i) => (
                <span key={role} className="flex items-center gap-4">
                  <span style={{ color: '#3D3530', fontSize: '1.05rem', fontWeight: 500, letterSpacing: '0.01em' }}>{role}</span>
                  {i < 2 && (
                    <span style={{
                      display: 'inline-block',
                      width: '1px',
                      height: '1.1rem',
                      background: '#C44534',
                      borderRadius: '2px',
                      opacity: 0.7,
                    }} />
                  )}
                </span>
              ))}
            </div>

            <p
              className="text-lg leading-relaxed italic max-w-md"
              style={{ color: '#8A7E76' }}
            >
              "I transform data into insights and ideas into visual stories."
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-10"
            >
              <a
                href="/DataScienceCV.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  background: '#1A1714',
                  color: '#F0E8D0',
                  fontFamily: "'Space Mono', monospace",
                  boxShadow: '0 8px 24px rgba(26,23,20,0.15)'
                }}
              >
                <FileText className="w-5 h-5" style={{ color: '#C44534' }} />
                View CV
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT: Interactive word map canvas */}
        <div className="relative hidden lg:block" style={{ minHeight: '100vh' }}>
          <BackgroundWordMap onWordClick={onWordClick} />
        </div>

      </div>
    </section>
  );
}
