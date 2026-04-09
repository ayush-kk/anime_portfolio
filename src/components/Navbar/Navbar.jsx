import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '#about', label: 'About', arc: '01' },
  { href: '#skills', label: 'Skills', arc: '02' },
  { href: '#experience', label: 'Experience', arc: '03' },
  { href: '#projects', label: 'Projects', arc: '04' },
  { href: '#contact', label: 'Contact', arc: '05' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['about', 'skills', 'experience', 'projects', 'contact'];
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      setActive(current ? `#${current}` : '');
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9990,
    padding: '0 clamp(1rem, 5vw, 3rem)',
    transition: 'all 0.4s ease',
    background: scrolled ? 'rgba(4,13,33,0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,107,43,0.2)' : 'none',
  };

  return (
    <>
      <nav style={navStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
          {/* Logo */}
          <motion.a href="#" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '36px', height: '36px', position: 'relative' }}>
              <svg viewBox="0 0 36 36" fill="none">
                <rect width="36" height="36" fill="var(--orange)" transform="rotate(0)" style={{ transformOrigin: 'center' }} />
                <text x="18" y="25" textAnchor="middle" fontFamily="var(--font-manga)" fontSize="18" fill="var(--bg-deep)" fontWeight="bold">AK</text>
              </svg>
            </div>
            <span style={{ fontFamily: 'var(--font-manga)', fontSize: '1.4rem', letterSpacing: '0.05em', color: 'var(--white)' }}>
              AYUSH<span style={{ color: 'var(--orange)' }}>.</span>
            </span>
          </motion.a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} className="nav-desktop">
            {navLinks.map((link, i) => (
              <motion.a key={link.href} href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                style={{
                  textDecoration: 'none', padding: '0.4rem 0.9rem', position: 'relative',
                  fontFamily: 'var(--font-manga)', fontSize: '1rem', letterSpacing: '0.05em',
                  color: active === link.href ? 'var(--orange)' : 'var(--white-dim)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--white)'}
                onMouseLeave={e => e.currentTarget.style.color = active === link.href ? 'var(--orange)' : 'var(--white-dim)'}
              >
                <span style={{ fontSize: '0.6rem', color: 'var(--orange)', position: 'absolute', top: '2px', left: '0.5rem', opacity: 0.6, fontFamily: 'var(--font-body)' }}>{link.arc}</span>
                {link.label}
                {active === link.href && (
                  <motion.div layoutId="nav-indicator" style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '2px', background: 'var(--orange)', borderRadius: '1px' }} />
                )}
              </motion.a>
            ))}
          </div>

          {/* CTA & Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <motion.a href="#contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="btn-primary" style={{ fontSize: '0.9rem', padding: '0.5rem 1.2rem', display: window.innerWidth < 640 ? 'none' : 'inline-flex' }}>
              <span>Let's Talk</span>
            </motion.a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="nav-hamburger"
              style={{ background: 'none', border: '2px solid var(--orange)', padding: '0.4rem', cursor: 'none', display: 'flex', flexDirection: 'column', gap: '4px', width: '36px', alignItems: 'center', justifyContent: 'center', height: '36px' }}>
              <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }} style={{ display: 'block', width: '18px', height: '2px', background: 'var(--orange)', transition: 'all 0.3s' }} />
              <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} style={{ display: 'block', width: '18px', height: '2px', background: 'var(--orange)' }} />
              <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }} style={{ display: 'block', width: '18px', height: '2px', background: 'var(--orange)', transition: 'all 0.3s' }} />
            </button>
          </div>
        </div>

        {/* CSS for desktop hiding hamburger at large screens */}
        <style>{`
          @media (min-width: 769px) { .nav-hamburger { display: none !important; } }
          @media (max-width: 768px) { .nav-desktop { display: none !important; } }
        `}</style>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 9991 }} />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'fixed', top: 0, right: 0, height: '100vh', width: 'min(320px, 85vw)',
                background: 'rgba(4,13,33,0.98)', backdropFilter: 'blur(20px)',
                borderLeft: '3px solid var(--orange)', zIndex: 9992,
                display: 'flex', flexDirection: 'column', padding: '6rem 2rem 2rem', gap: '0.5rem',
              }}
            >
              {navLinks.map((link, i) => (
                <motion.a key={link.href} href={link.href}
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    textDecoration: 'none', padding: '1rem', borderBottom: '1px solid rgba(255,107,43,0.15)',
                    fontFamily: 'var(--font-manga)', fontSize: '1.6rem', letterSpacing: '0.05em',
                    color: active === link.href ? 'var(--orange)' : 'var(--white)',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}
                >
                  <span>{link.label}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--orange)', fontFamily: 'var(--font-body)', opacity: 0.7 }}>{link.arc}</span>
                </motion.a>
              ))}
              <motion.a href="#contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                className="btn-primary" onClick={() => setMenuOpen(false)} style={{ marginTop: '1.5rem', justifyContent: 'center' }}>
                <span>Let's Talk 🏴‍☠️</span>
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
