import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { personal, certifications } from '../../data/portfolio';

function useReveal(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
        }
      });
    }, { threshold: 0.1 });
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function AnimePortrait() {
  return (
    <svg viewBox="0 0 400 450" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" style={{ maxWidth: '380px' }}>
      <defs>
        <radialGradient id="portraitBg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="rgba(255,107,43,0.15)" />
          <stop offset="100%" stopColor="rgba(4,13,33,0)" />
        </radialGradient>
        <clipPath id="portraitFrame">
          <polygon points="20,0 380,0 400,20 400,430 380,450 20,450 0,430 0,20" />
        </clipPath>
        <linearGradient id="codeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--purple)" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      {/* Background */}
      <polygon points="20,0 380,0 400,20 400,430 380,450 20,450 0,430 0,20" fill="#0E1E35" />
      <ellipse cx="200" cy="200" rx="180" ry="180" fill="url(#portraitBg)" />

      {/* Manga panel border */}
      <polygon points="20,0 380,0 400,20 400,430 380,450 20,450 0,430 0,20" fill="none" stroke="var(--orange)" strokeWidth="3" />
      <polygon points="24,4 376,4 396,24 396,426 376,446 24,446 4,426 4,24" fill="none" stroke="rgba(255,107,43,0.2)" strokeWidth="1" />

      {/* Background halftone dots */}
      {Array.from({length:8}).map((_,r)=>Array.from({length:8}).map((_,c)=>(
        <circle key={`${r}-${c}`} cx={50+c*45} cy={50+r*50} r="2" fill="rgba(255,107,43,0.06)" />
      )))}

      {/* Code lines decoration */}
      {[0,1,2,3].map(i => (
        <rect key={i} x="30" y={300+i*22} width={`${60+i*20}%`} height="6" rx="3" fill="rgba(0,212,255,0.08)" />
      ))}

      {/* Character */}
      {/* Body/coat */}
      <path d="M 120 380 Q 115 340 130 310 L 200 300 L 270 310 Q 285 340 280 380 Z" fill="#1a2744" />
      <path d="M 130 310 Q 120 360 115 380 L 140 380 Q 145 355 155 330 Z" fill="#0E1E35" />
      <path d="M 270 310 Q 280 360 285 380 L 260 380 Q 255 355 245 330 Z" fill="#0E1E35" />

      {/* Collar/shirt */}
      <path d="M 170 315 L 200 340 L 230 315 L 220 305 L 200 318 L 180 305 Z" fill="white" opacity="0.9" />

      {/* Neck */}
      <rect x="188" y="270" width="24" height="35" rx="8" fill="#F5CBA7" />

      {/* Head */}
      <ellipse cx="200" cy="240" rx="52" ry="50" fill="#F5CBA7" />

      {/* Hair */}
      <path d="M 148 228 Q 150 180 200 172 Q 250 180 252 228 L 248 200 Q 230 168 200 165 Q 170 168 152 200 Z" fill="#1a1a1a" />
      <path d="M 150 225 Q 145 200 152 185 Q 156 205 154 220 Z" fill="#1a1a1a" />
      <path d="M 250 225 Q 255 200 248 185 Q 244 205 246 220 Z" fill="#1a1a1a" />
      <path d="M 200 165 Q 195 148 200 140 Q 205 148 200 165 Z" fill="#1a1a1a" />
      <path d="M 185 166 Q 178 150 182 142 Q 188 155 185 166 Z" fill="#1a1a1a" />
      <path d="M 215 166 Q 222 150 218 142 Q 212 155 215 166 Z" fill="#1a1a1a" />

      {/* Eyes */}
      <ellipse cx="183" cy="238" rx="10" ry="11" fill="white" />
      <ellipse cx="217" cy="238" rx="10" ry="11" fill="white" />
      <circle cx="184" cy="240" r="7" fill="#1a1a2e" />
      <circle cx="218" cy="240" r="7" fill="#1a1a2e" />
      <circle cx="185" cy="240" r="4" fill="#2244aa" />
      <circle cx="219" cy="240" r="4" fill="#2244aa" />
      <circle cx="187" cy="238" r="2" fill="white" />
      <circle cx="221" cy="238" r="2" fill="white" />
      {/* Eyebrows */}
      <path d="M 175 227 Q 183 222 191 226" stroke="#1a1a1a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 209 226 Q 217 222 225 227" stroke="#1a1a1a" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Glasses */}
      <rect x="174" y="230" width="22" height="16" rx="4" fill="none" stroke="rgba(0,212,255,0.6)" strokeWidth="1.5" />
      <rect x="204" y="230" width="22" height="16" rx="4" fill="none" stroke="rgba(0,212,255,0.6)" strokeWidth="1.5" />
      <line x1="196" y1="238" x2="204" y2="238" stroke="rgba(0,212,255,0.6)" strokeWidth="1.5" />
      <line x1="174" y1="238" x2="162" y2="236" stroke="rgba(0,212,255,0.6)" strokeWidth="1.5" />
      <line x1="226" y1="238" x2="238" y2="236" stroke="rgba(0,212,255,0.6)" strokeWidth="1.5" />

      {/* Nose, mouth */}
      <path d="M 196 250 Q 200 256 204 250" stroke="#d4956a" strokeWidth="1.5" fill="none" />
      <path d="M 187 262 Q 200 272 213 262" stroke="#cc4444" strokeWidth="2" fill="rgba(255,150,150,0.3)" />

      {/* Straw Hat */}
      <motion.g animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 3, repeat: Infinity }} style={{ transformOrigin: '200px 210px' }}>
        <ellipse cx="200" cy="216" rx="65" ry="12" fill="var(--gold)" />
        <ellipse cx="200" cy="214" rx="65" ry="10" fill="#FFE566" />
        <path d="M 148 214 Q 150 176 200 170 Q 250 176 252 214 Z" fill="var(--gold)" />
        <path d="M 153 212 Q 155 180 200 174 Q 245 180 247 212 Z" fill="#FFD700" />
        <rect x="143" y="208" width="114" height="11" rx="3" fill="var(--red)" />
        <rect x="143" y="209" width="114" height="9" rx="3" fill="#FF4466" />
        <circle cx="200" cy="213" r="6" fill="#CC0033" />
      </motion.g>

      {/* Arms */}
      <path d="M 130 320 Q 100 350 90 390 L 115 390 Q 118 360 140 335 Z" fill="#F5CBA7" />
      <path d="M 270 320 Q 300 350 310 390 L 285 390 Q 282 360 260 335 Z" fill="#F5CBA7" />

      {/* Laptop in hands */}
      <rect x="130" y="380" width="140" height="10" rx="4" fill="#2a3a5a" />
      <rect x="138" y="355" width="124" height="28" rx="4" fill="#1a2744" stroke="rgba(0,212,255,0.3)" strokeWidth="1" />
      {/* Code on screen */}
      <rect x="145" y="360" width="50" height="3" rx="1.5" fill="rgba(0,212,255,0.5)" />
      <rect x="145" y="366" width="35" height="3" rx="1.5" fill="rgba(255,107,43,0.5)" />
      <rect x="155" y="372" width="60" height="3" rx="1.5" fill="rgba(0,255,136,0.4)" />

      {/* Tech badges floating */}
      <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
        <rect x="310" y="180" width="70" height="26" rx="4" fill="rgba(0,212,255,0.15)" stroke="rgba(0,212,255,0.4)" strokeWidth="1" />
        <text x="345" y="198" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="11" fill="#00D4FF" fontWeight="700">.NET</text>
      </motion.g>
      <motion.g animate={{ y: [0, 6, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}>
        <rect x="20" y="200" width="70" height="26" rx="4" fill="rgba(255,107,43,0.15)" stroke="rgba(255,107,43,0.4)" strokeWidth="1" />
        <text x="55" y="218" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="11" fill="#FF6B2B" fontWeight="700">React</text>
      </motion.g>
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }}>
        <rect x="22" y="300" width="70" height="26" rx="4" fill="rgba(124,58,237,0.15)" stroke="rgba(124,58,237,0.4)" strokeWidth="1" />
        <text x="57" y="318" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="11" fill="#7C3AED" fontWeight="700">AI/ML</text>
      </motion.g>
    </svg>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  return (
    <section id="about" ref={sectionRef} style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1rem, 5vw, 3rem)', position: 'relative', overflow: 'hidden' }}>
      {/* Section background */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)', gap: '4rem', alignItems: 'center' }} className="about-grid">
          <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;}.about-portrait{max-width:300px!important;margin:0 auto!important;}}`}</style>

          {/* Portrait */}
          <div className="reveal-left about-portrait" style={{ position: 'relative' }}>
            <AnimePortrait />
            {/* Decorative elements */}
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', border: '2px dashed rgba(255,107,43,0.3)', borderRadius: '50%' }} />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              style={{ position: 'absolute', bottom: '-15px', left: '-15px', width: '60px', height: '60px', border: '2px solid rgba(0,212,255,0.2)', borderRadius: '50%' }} />
          </div>

          {/* Text */}
          <div>
            <div className="reveal-up">
              <span className="section-tag">Arc 00 — Origin Story</span>
              <h2 className="section-title">About <span>Me</span></h2>
            </div>

            <p className="reveal-up" style={{ color: 'var(--white-dim)', margin: '1.5rem 0', lineHeight: 1.8 }}>
              {personal.summary}
            </p>

            <div className="reveal-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', margin: '2rem 0' }}>
              {[
                { label: 'Location', val: 'India (Global Remote)', icon: '🗺️' },
                { label: 'Company', val: 'Capgemini Engineering', icon: '🏢' },
                { label: 'Education', val: 'B.Tech, JECRC Jaipur', icon: '🎓' },
                { label: 'Focus', val: '.NET + React + Gen AI', icon: '🎯' },
              ].map((item) => (
                <div key={item.label} style={{ padding: '0.75rem', borderLeft: '3px solid var(--orange)', background: 'rgba(255,107,43,0.04)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--orange)', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', fontWeight: 700 }}>{item.label}</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--white)', fontWeight: 600 }}>{item.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="reveal-up">
              <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.2rem', letterSpacing: '0.05em', color: 'var(--white)', marginBottom: '1rem' }}>
                🏆 Certifications
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {certifications.map((cert) => (
                  <div key={cert.name} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0.75rem', background: 'rgba(255,107,43,0.04)', border: '1px solid rgba(255,107,43,0.15)', borderRadius: '0' }}>
                    <div style={{ width: '8px', height: '8px', background: cert.color, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.85rem', color: 'var(--white)', fontWeight: 600 }}>{cert.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--white-dim)' }}>{cert.issuer} · {cert.year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-up" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={`mailto:${personal.email}`} className="btn-primary"><span>📧 Email Me</span></a>
              <a href={personal.portfolio} target="_blank" rel="noreferrer" className="btn-outline">Portfolio ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
