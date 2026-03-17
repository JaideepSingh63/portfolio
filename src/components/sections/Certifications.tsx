import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

// Real certificate data
const specializedCertifications = [
  {
    title: "Complete Web & Mobile Designer: UI/UX, Figma",
    issuer: "Udemy",
    date: "2026",
    description: "Mastering user interface design principles, Figma layouts, and user experience research methodologies.",
    file: "/certificates/ui ux certificate.pdf",
    icon: <ShieldCheck className="w-5 h-5" style={{ color: '#C44534' }} />
  },
  {
    title: "Large Language Models (LLMs)",
    issuer: "NPTEL (IIT Madras)",
    date: "2025",
    description: "Successfully completed the 12-week NPTEL Online Certification course with a consolidated score of 65%.",
    file: "/certificates/Introduction to Large Language Models (LLMs).pdf",
    icon: <ShieldCheck className="w-5 h-5" style={{ color: '#C44534' }} />
  },
  {
    title: "Excel Data Visualization",
    issuer: "LinkedIn Learning",
    date: "2025",
    description: "Designing complex, custom visualizations and interactive dashboards within Microsoft Excel.",
    file: "/certificates/CertificateOfCompletion_Excel Data Visualization Designing Custom Visualizations (1).pdf",
    icon: <ShieldCheck className="w-5 h-5" style={{ color: '#C44534' }} />
  },
  {
    title: "Generative AI Apps & Solutions",
    issuer: "Udemy",
    date: "2025",
    description: "Building generative AI applications using professional no-code platforms and AI integrations.",
    file: "/certificates/Build Generative AI Apps and Solutions with No-Code Tools certificate.pdf",
    icon: <ShieldCheck className="w-5 h-5" style={{ color: '#C44534' }} />
  },
  {
    title: "Master Generative AI Tools",
    issuer: "Udemy",
    date: "2025",
    description: "Expert-level training in prompt engineering and AI workflow automation.",
    file: "/certificates/Master Generative AI & Generative AI tools (ChatGPT & more) certificate.pdf",
    icon: <ShieldCheck className="w-5 h-5" style={{ color: '#C44534' }} />
  }
];

const generalCertifications = [
  {
    title: "GEN AI NASSCOM",
    issuer: "SFJ (Skill Development Program)",
    date: "2026",
    description: "Successfully completed the GEN AI NASSCOM course under the national Skill Development Program.",
    file: "/certificates/certificate-CERT-1772302396700.png",
    icon: <CheckCircle2 className="w-5 h-5" style={{ color: '#1B7A6E' }} />
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "2026",
    description: "Successfully passed the HackerRank skill certification test for core Java proficiency.",
    file: "/certificates/java_basic certificate.pdf",
    icon: <CheckCircle2 className="w-5 h-5" style={{ color: '#1B7A6E' }} />
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "2025",
    description: "Successfully passed the HackerRank skill certification test for core Python proficiency.",
    file: "/certificates/python_basic certificate.pdf",
    icon: <CheckCircle2 className="w-5 h-5" style={{ color: '#1B7A6E' }} />
  },
  {
    title: "Computational Theory: Language Principle & Finite Automata Theory",
    issuer: "Infosys Springboard",
    date: "2025",
    description: "Deep dive into the theoretical bounds of computation and formal language analysis.",
    file: "/certificates/Computational Theory_ Language Principle & Finite Automata Theory.pdf",
    icon: <CheckCircle2 className="w-5 h-5" style={{ color: '#1B7A6E' }} />
  },
  {
    title: "ChatGPT Made Easy: AI Essentials for Beginners",
    issuer: "Udemy",
    date: "2025",
    description: "Introduction to artificial intelligence tools and effective usage for daily tasks.",
    file: "/certificates/ChatGPT Made Easy- AI Essentials for Beginners certificate.pdf",
    icon: <CheckCircle2 className="w-5 h-5" style={{ color: '#1B7A6E' }} />
  },
  {
    title: "From Data to Decisions: A Hands-On Approach to Data Science",
    issuer: "LPU (Centre for Professional Enhancement)",
    date: "2025",
    description: "Successfully completed the skill development course with 'O' Grade, focusing on hands-on data science and decision making.",
    file: "/certificates/12309496_846_20_08_2025.pdf",
    icon: <CheckCircle2 className="w-5 h-5" style={{ color: '#1B7A6E' }} />
  }
];

export function Certifications() {
  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center">
      <div className="max-w-7xl w-full">

        <motion.div 
          id="certifications"
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-100px" }} 
          className="pt-16 -mt-16"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
              style={{ background: '#F0E8D0', border: '1px solid rgba(196,69,52,0.2)', color: '#C44534', fontFamily: "'Space Mono', monospace" }}>
              <Award className="w-4 h-4" /> Certifications
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
              Credentials & Achievements
            </h2>
            <p className="max-w-2xl mx-auto text-lg" style={{ color: '#8A7E76' }}>
              A collection of official certifications showcasing my ongoing commitment to mastering data analysis, programming, and specialized technologies.
            </p>
          </div>

          <div className="flex flex-col gap-16">
            
            {/* Specialized Certifications */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.04em' }}>
                <ShieldCheck className="w-6 h-6" style={{ color: '#C44534' }} /> Specialized & Domain Certifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {specializedCertifications.map((cert, index) => (
                  <GlassCard key={index} className="flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 rounded-xl" style={{ background: '#F0E8D0', border: `1px solid rgba(196,69,52,0.2)` }}>
                        {cert.icon}
                      </div>
                      <span className="text-sm font-bold px-3 py-1 rounded-full" style={{ background: 'transparent', border: '1px solid rgba(26,23,20,0.1)', color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>
                        {cert.date}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>{cert.title}</h4>
                    <p className="text-sm font-bold mb-4 uppercase tracking-wider" style={{ color: '#C44534' }}>Issued by {cert.issuer}</p>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: '#3D3530' }}>{cert.description}</p>
                    
                    <a 
                      href={cert.file} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-auto flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-bold uppercase transition-all"
                      style={{ background: 'rgba(196,69,52,0.1)', color: '#C44534', border: '1px solid rgba(196,69,52,0.2)', fontFamily: "'Space Mono', monospace" }}
                    >
                      View Certificate <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* General Certifications */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.04em' }}>
                <CheckCircle2 className="w-6 h-6" style={{ color: '#1B7A6E' }} /> General & Foundational Courses
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generalCertifications.map((cert, index) => (
                  <GlassCard key={index} className="flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 rounded-xl" style={{ background: '#F0E8D0', border: `1px solid rgba(27,122,110,0.2)` }}>
                        {cert.icon}
                      </div>
                      <span className="text-sm font-bold px-3 py-1 rounded-full" style={{ background: 'transparent', border: '1px solid rgba(26,23,20,0.1)', color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>
                        {cert.date}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>{cert.title}</h4>
                    <p className="text-sm font-bold mb-4 uppercase tracking-wider" style={{ color: '#1B7A6E' }}>Issued by {cert.issuer}</p>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: '#3D3530' }}>{cert.description}</p>
                    
                    <a 
                      href={cert.file} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-auto flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-bold uppercase transition-all"
                      style={{ background: 'rgba(27,122,110,0.1)', color: '#1B7A6E', border: '1px solid rgba(27,122,110,0.2)', fontFamily: "'Space Mono', monospace" }}
                    >
                      View Certificate <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </GlassCard>
                ))}
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
