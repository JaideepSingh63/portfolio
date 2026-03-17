import { useState } from 'react';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Work', href: '#projects' },
  { label: 'Design', href: '#design' },
  { label: 'Contact', href: '#contact' },
];

function NavLink({ label, onClick }: { label: string; href: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'Inter, sans-serif',
        fontSize: '0.9rem',
        fontWeight: 500,
        color: hovered ? '#C44534' : '#3D3530',
        padding: '0.25rem 0',
        position: 'relative',
        letterSpacing: '0.03em',
        transition: 'color 0.2s ease',
      }}
    >
      {label}
      {/* Animated underline */}
      <span
        style={{
          position: 'absolute',
          bottom: '-2px',
          left: 0,
          width: hovered ? '100%' : '0%',
          height: '1.5px',
          background: '#C44534',
          transition: 'width 0.25s ease',
          borderRadius: '2px',
          display: 'block',
        }}
      />
    </button>
  );
}

export function Navbar() {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem 2rem',
        background: 'rgba(250,245,228,0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(26,23,20,0.08)',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => scrollTo('#hero')}
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '1.4rem',
          letterSpacing: '0.08em',
          color: '#1A1714',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
        }}
      >
        JS
      </button>

      {/* Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {NAV_LINKS.map(link => (
          <NavLink
            key={link.label}
            label={link.label}
            href={link.href}
            onClick={() => scrollTo(link.href)}
          />
        ))}
      </div>
    </motion.nav>
  );
}
