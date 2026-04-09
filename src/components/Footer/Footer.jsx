import { motion } from 'framer-motion';
import { personal } from '../../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: 'rgba(4,13,33,0.95)', borderTop: '3px solid rgba(255,107,43,0.3)', padding: '3rem clamp(1rem, 5vw, 3rem) 1.5rem', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative waves */}
      <svg style={{ position: 'absolute', top: 0, left: 0, right: 0, opacity: 0.15 }} viewBox="0 0 1200 60" preserveAspectRatio="none" width="100%" height="60">
        <path d="M0,30 Q150,10 300,30 Q450,50 600,30 Q750,10 900,30 Q1050,50 1200,30 L1200,0 L0,0 Z" fill="var(--orange)" />
      </svg>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'var(--font-manga)', fontSize: '2rem', letterSpacing: '0.05em', color: 'var(--white)', marginBottom: '0.75rem' }}>
              AYUSH<span style={{ color: 'var(--orange)' }}>.</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--white-dim)', lineHeight: 1.7, maxWidth: '240px' }}>
              Software Developer crafting enterprise solutions and AI-powered tools. Setting sail on the Grand Line!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-manga)', fontSize: '1rem', letterSpacing: '0.1em', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: '1rem' }}>Quick Links</h4>
            {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} style={{ display: 'block', fontSize: '0.88rem', color: 'var(--white-dim)', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--orange)'}
                onMouseLeave={e => e.target.style.color = 'var(--white-dim)'}>
                → {link}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-manga)', fontSize: '1rem', letterSpacing: '0.1em', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: '1rem' }}>Contact</h4>
            <a href={`mailto:${personal.email}`} style={{ display: 'block', fontSize: '0.85rem', color: 'var(--white-dim)', textDecoration: 'none', marginBottom: '0.5rem' }}>📧 {personal.email}</a>
            <a href={`tel:${personal.phone}`} style={{ display: 'block', fontSize: '0.85rem', color: 'var(--white-dim)', textDecoration: 'none', marginBottom: '0.5rem' }}>📱 {personal.phone}</a>
            <a href={personal.portfolio} target="_blank" rel="noreferrer" style={{ display: 'block', fontSize: '0.85rem', color: 'var(--white-dim)', textDecoration: 'none' }}>🌐 Portfolio</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,107,43,0.15)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--white-dim)' }}>
            © {year} Ayush Kumar. Built with <span style={{ color: 'var(--orange)' }}>⚡</span> React + Framer Motion
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ fontSize: '1.2rem' }}>🏴‍☠️</motion.div>
            <span style={{ fontFamily: 'var(--font-manga)', fontSize: '0.85rem', color: 'var(--orange)', letterSpacing: '0.05em' }}>
              I WILL BECOME A KING OF DEVELOPERS!
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
