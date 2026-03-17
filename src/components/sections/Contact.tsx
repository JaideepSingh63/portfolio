import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

const inputStyle = {
  background: '#F0E8D0',
  border: '1px solid rgba(26,23,20,0.12)',
  borderRadius: '0.5rem',
  padding: '0.75rem 1rem',
  color: '#1A1714',
  outline: 'none',
  fontFamily: 'Inter, sans-serif',
  width: '100%',
};

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      console.log("Submitting form to Formspree...");
      const response = await fetch('https://formspree.io/f/xojkwnaz', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio Message from ${form.name}`
        })
      });

      if (response.ok) {
        console.log("Form successfully submitted!");
        setSent(true);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 5000);
      } else {
        const errorData = await response.json();
        console.error("Formspree error response:", errorData);
        alert("Failed to send message. Please check your email for a Formspree verification link if this is your first time.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("An error occurred while sending the message. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full py-24 px-4 md:px-8 z-10 flex justify-center">
      <div className="max-w-7xl w-full">

        <motion.div 
          id="contact"
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, margin: "-100px" }}
          className="pt-16 -mt-16"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase mb-6"
              style={{ background: '#F0E8D0', border: '1px solid rgba(27,122,110,0.2)', color: '#1B7A6E', fontFamily: "'Space Mono', monospace" }}>
              <Mail className="w-4 h-4" /> Contact
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 4rem)', color: '#1A1714', letterSpacing: '0.04em' }}>
              Let's Connect
            </h2>
            <p className="max-w-xl mx-auto text-lg" style={{ color: '#8A7E76' }}>
              Open for opportunities, collaborations, and conversations about data and design.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <GlassCard className="flex flex-col gap-4">
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>Find Me Online</h3>
              {[
                { href: 'mailto:jaideep2022singh@gmail.com', icon: <Mail className="w-5 h-5" style={{ color: '#C44534' }} />, title: 'Email', sub: 'jaideep2022singh@gmail.com', accent: '#C44534' },
                { href: 'https://www.linkedin.com/in/jaideep-singh-s7/', icon: <Linkedin className="w-5 h-5" style={{ color: '#1B7A6E' }} />, title: 'LinkedIn', sub: 'linkedin.com/in/jaideep-singh-s7', accent: '#1B7A6E' },
                { href: 'https://github.com/JaideepSingh63', icon: <Github className="w-5 h-5" style={{ color: '#3D3530' }} />, title: 'GitHub', sub: 'github.com/JaideepSingh63', accent: '#3D3530' },
              ].map(({ href, icon, title, sub }) => (
                <a key={title} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl transition-all group" style={{ background: '#F0E8D0', border: '1px solid rgba(26,23,20,0.08)' }}>
                  <div className="p-3 rounded-xl" style={{ background: '#FAF5E4', border: `1px solid rgba(26,23,20,0.1)` }}>{icon}</div>
                  <div>
                    <p className="font-medium transition-colors" style={{ color: '#1A1714', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.04em', fontSize: '1.05rem' }}>{title}</p>
                    <p className="text-sm" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace", fontSize: '0.75rem' }}>{sub}</p>
                  </div>
                </a>
              ))}
            </GlassCard>

            <GlassCard>
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#1A1714', letterSpacing: '0.03em' }}>Send a Message</h3>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>Name</label>
                  <input type="text" required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" style={{ ...inputStyle }} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>Email</label>
                  <input type="email" required value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com" style={{ ...inputStyle }} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm" style={{ color: '#8A7E76', fontFamily: "'Space Mono', monospace" }}>Message</label>
                  <textarea required rows={4} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="Tell me what's on your mind..." style={{ ...inputStyle, resize: 'none' }} />
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-lg font-semibold tracking-wide transition-opacity hover:opacity-90 disabled:opacity-50"
                  style={{ background: '#C44534', color: '#FAF5E4', fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', fontSize: '1.1rem' }}>
                  {sent ? '✅ Message Sent!' : loading ? 'Sending...' : (<><Send className="w-4 h-4" /> Send Message</>)}
                </button>
              </form>
            </GlassCard>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
