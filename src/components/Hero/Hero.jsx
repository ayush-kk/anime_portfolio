import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { personal, stats } from '../../data/portfolio';

const TITLES = ['.NET Developer', 'React Developer', 'AI Engineer', 'Full-Stack Dev', 'Problem Solver'];

function TypedText({ texts }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const target = texts[idx];
    if (!deleting && displayed === target) {
      const t = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(t);
    }
    if (deleting && displayed === '') {
      setDeleting(false);
      setIdx((i) => (i + 1) % texts.length);
      return;
    }
    const speed = deleting ? 60 : 100;
    const t = setTimeout(() => {
      setDisplayed(deleting ? displayed.slice(0, -1) : target.slice(0, displayed.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [displayed, deleting, idx, texts]);
  return (
    <span style={{ color: 'var(--orange)' }}>
      {displayed}
      <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.7, repeat: Infinity }}
        style={{ display: 'inline-block', width: '3px', height: '1em', background: 'var(--orange)', marginLeft: '2px', verticalAlign: 'middle' }} />
    </span>
  );
}

function Particles() {
  const particles = Array.from({ length: 20 });
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map((_, i) => (
        <motion.div key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 1}px`,
            height: `${Math.random() * 4 + 1}px`,
            borderRadius: '50%',
            background: i % 3 === 0 ? 'var(--orange)' : i % 3 === 1 ? 'var(--gold)' : 'var(--cyan)',
            opacity: Math.random() * 0.6 + 0.2,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: Math.random() * 4 + 3, repeat: Infinity, delay: Math.random() * 3, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

function OnePieceHero() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 600 700" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FF6B2B" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#040D21" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="skyGrad" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#0A1628" />
          <stop offset="100%" stopColor="#040D21" />
        </radialGradient>
        <filter id="heroGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <linearGradient id="oceanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0077B6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#023E8A" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="swordGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8E8E8" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#C0C0C0" />
        </linearGradient>
        <clipPath id="panelClip"><rect x="0" y="0" width="600" height="700" /></clipPath>
      </defs>

      <g clipPath="url(#panelClip)">
        {/* Sky/Background */}
        <rect width="600" height="700" fill="url(#skyGrad)" />
        <ellipse cx="300" cy="280" rx="240" ry="240" fill="url(#bgGlow)" />

        {/* Stars */}
        {[...Array(30)].map((_, i) => (
          <motion.circle key={i}
            cx={Math.sin(i * 2.3) * 280 + 300}
            cy={Math.cos(i * 1.7) * 200 + 180}
            r={Math.random() > 0.7 ? 2 : 1}
            fill="white"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}

        {/* Speed lines (manga style) */}
        {[...Array(16)].map((_, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const x2 = Math.cos(angle) * 500 + 300;
          const y2 = Math.sin(angle) * 400 + 320;
          return <line key={i} x1="300" y1="320" x2={x2} y2={y2} stroke="rgba(255,107,43,0.06)" strokeWidth={Math.random() * 2 + 0.5} />;
        })}

        {/* Ocean waves */}
        <motion.g animate={{ x: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
          <path d="M -50 580 Q 50 560 150 580 Q 250 600 350 575 Q 450 550 550 570 Q 650 590 700 575 L 700 700 L -50 700 Z" fill="url(#oceanGrad)" opacity="0.9" />
          <path d="M -50 610 Q 75 590 175 610 Q 275 630 375 605 Q 475 580 575 600 Q 650 615 700 605 L 700 700 L -50 700 Z" fill="#023E8A" opacity="0.7" />
          {/* Wave highlights */}
          <path d="M 0 580 Q 80 565 160 580" stroke="rgba(0,212,255,0.4)" strokeWidth="2" fill="none" />
          <path d="M 200 575 Q 300 558 380 578" stroke="rgba(0,212,255,0.3)" strokeWidth="2" fill="none" />
          <path d="M 420 570 Q 510 555 580 572" stroke="rgba(0,212,255,0.3)" strokeWidth="2" fill="none" />
        </motion.g>

        {/* Ship silhouette */}
        <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} opacity="0.6">
          <path d="M 420 560 L 440 500 L 520 500 L 540 560 Z" fill="#0A1628" stroke="rgba(255,107,43,0.3)" strokeWidth="1" />
          <rect x="470" y="430" width="4" height="80" fill="rgba(255,107,43,0.5)" />
          <path d="M 474 440 L 510 460 L 474 480 Z" fill="rgba(255,107,43,0.4)" />
          <path d="M 474 440 L 438 460 L 474 480 Z" fill="rgba(255,107,43,0.3)" />
          {/* Jolly Roger on sail */}
          <circle cx="488" cy="460" r="6" fill="rgba(255,107,43,0.5)" />
          <line x1="484" y1="456" x2="492" y2="464" stroke="rgba(255,107,43,0.7)" strokeWidth="1.5" />
          <line x1="492" y1="456" x2="484" y2="464" stroke="rgba(255,107,43,0.7)" strokeWidth="1.5" />
        </motion.g>

        {/* Main character silhouette */}
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          filter="url(#heroGlow)"
        >
          {/* Cape / coat flowing */}
          <motion.path
            d="M 255 480 Q 220 510 210 560 Q 230 540 260 560 L 280 480 Z"
            fill="#FF2D55" opacity="0.85"
            animate={{ d: ["M 255 480 Q 220 510 210 560 Q 230 540 260 560 L 280 480 Z", "M 255 480 Q 215 520 205 565 Q 225 545 255 565 L 280 480 Z", "M 255 480 Q 220 510 210 560 Q 230 540 260 560 L 280 480 Z"] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 345 480 Q 380 510 390 560 Q 370 540 340 560 L 320 480 Z"
            fill="#FF2D55" opacity="0.85"
            animate={{ d: ["M 345 480 Q 380 510 390 560 Q 370 540 340 560 L 320 480 Z", "M 345 480 Q 385 520 395 565 Q 375 545 345 565 L 320 480 Z", "M 345 480 Q 380 510 390 560 Q 370 540 340 560 L 320 480 Z"] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          />

          {/* Body */}
          <rect x="268" y="390" width="64" height="110" rx="8" fill="#1a2744" />
          <rect x="268" y="390" width="64" height="50" rx="4" fill="#0E1E35" />

          {/* Scar / X detail on chest */}
          <line x1="285" y1="410" x2="315" y2="440" stroke="rgba(255,45,85,0.6)" strokeWidth="2" />
          <line x1="315" y1="410" x2="285" y2="440" stroke="rgba(255,45,85,0.6)" strokeWidth="2" />

          {/* Belt */}
          <rect x="268" y="465" width="64" height="12" rx="2" fill="var(--orange)" />
          <rect x="293" y="463" width="14" height="16" rx="2" fill="var(--gold)" />

          {/* Neck */}
          <rect x="290" y="368" width="20" height="28" rx="6" fill="#F5CBA7" />

          {/* Head */}
          <ellipse cx="300" cy="345" rx="38" ry="36" fill="#F5CBA7" />
          {/* Face detail */}
          <circle cx="287" cy="342" r="5" fill="white" />
          <circle cx="313" cy="342" r="5" fill="white" />
          <circle cx="288" cy="343" r="3" fill="#1a1a2e" />
          <circle cx="314" cy="343" r="3" fill="#1a1a2e" />
          {/* Scar under eye */}
          <path d="M 289 352 Q 293 358 297 352" stroke="#FF2D55" strokeWidth="1.5" fill="none" />
          {/* Mouth - grinning */}
          <path d="M 287 360 Q 300 372 313 360" stroke="#1a1a2e" strokeWidth="2" fill="rgba(255,100,100,0.3)" />

          {/* Hair */}
          <path d="M 262 330 Q 270 300 300 295 Q 330 300 338 330 L 335 310 Q 320 288 300 285 Q 280 288 265 310 Z" fill="#1a1a1a" />
          {/* Hair spikes */}
          <path d="M 265 320 Q 260 300 268 290 Q 272 308 270 318 Z" fill="#1a1a1a" />
          <path d="M 335 320 Q 340 300 332 290 Q 328 308 330 318 Z" fill="#1a1a1a" />
          <path d="M 300 286 Q 295 270 300 262 Q 305 270 300 286 Z" fill="#1a1a1a" />

          {/* Straw Hat */}
          <motion.g
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '300px 315px' }}
          >
            <ellipse cx="300" cy="322" rx="52" ry="11" fill="var(--gold)" />
            <ellipse cx="300" cy="320" rx="52" ry="9" fill="#FFE566" />
            <path d="M 256 320 Q 258 290 300 284 Q 342 290 344 320 Z" fill="var(--gold)" />
            <path d="M 260 318 Q 262 293 300 287 Q 338 293 340 318 Z" fill="#FFD700" />
            <rect x="252" y="314" width="96" height="10" rx="2" fill="var(--red)" />
            <rect x="252" y="315" width="96" height="8" rx="2" fill="#FF4466" />
            <circle cx="300" cy="319" r="5" fill="#CC0033" />
          </motion.g>

          {/* Arms */}
          <motion.g animate={{ rotate: [-5, 5, -5] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '268px 405px' }}>
            <path d="M 268 400 Q 230 430 215 460" stroke="#F5CBA7" strokeWidth="18" strokeLinecap="round" fill="none" />
            <path d="M 268 400 Q 230 430 215 460" stroke="#1a2744" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.4" />
          </motion.g>
          <motion.g animate={{ rotate: [5, -5, 5] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }} style={{ transformOrigin: '332px 405px' }}>
            <path d="M 332 400 Q 380 425 395 450" stroke="#F5CBA7" strokeWidth="18" strokeLinecap="round" fill="none" />
            {/* Sword in right hand */}
            <line x1="395" y1="448" x2="450" y2="390" stroke="url(#swordGrad)" strokeWidth="5" strokeLinecap="round" />
            <line x1="405" y1="440" x2="420" y2="432" stroke="var(--gold)" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="395" cy="450" rx="8" ry="8" fill="var(--gold)" />
          </motion.g>

          {/* Legs */}
          <rect x="276" y="500" width="22" height="60" rx="8" fill="#1a2744" />
          <rect x="302" y="500" width="22" height="60" rx="8" fill="#1a2744" />
          {/* Boots */}
          <path d="M 272 555 Q 270 575 285 575 Q 300 575 298 555 Z" fill="#0A0E1A" />
          <path d="M 298 555 Q 296 575 315 575 Q 328 575 326 555 Z" fill="#0A0E1A" />
        </motion.g>

        {/* Aura/power effect */}
        <motion.ellipse cx="300" cy="520" rx="80" ry="15" fill="rgba(255,107,43,0.12)"
          animate={{ rx: [80, 100, 80], opacity: [0.12, 0.25, 0.12] }}
          transition={{ duration: 2, repeat: Infinity }} />

        {/* Energy sparks */}
        {[...Array(6)].map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const bx = Math.cos(angle) * 90 + 300;
          const by = Math.sin(angle) * 80 + 420;
          return (
            <motion.circle key={i} cx={bx} cy={by} r="3"
              fill={i % 2 === 0 ? 'var(--orange)' : 'var(--gold)'}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
            />
          );
        })}

        {/* Decorative corner manga borders */}
        <rect x="0" y="0" width="600" height="6" fill="var(--orange)" opacity="0.8" />
        <rect x="0" y="694" width="600" height="6" fill="var(--orange)" opacity="0.8" />
        <rect x="0" y="0" width="6" height="700" fill="var(--orange)" opacity="0.4" />
        <rect x="594" y="0" width="6" height="700" fill="var(--orange)" opacity="0.4" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left - rect.width / 2) / 30);
      mouseY.set((e.clientY - rect.top - rect.height / 2) / 30);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '70px' }}>
      {/* Animated background gradient */}
      <motion.div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 40%, rgba(255,107,43,0.08) 0%, transparent 60%)', x: smoothX, y: smoothY, pointerEvents: 'none' }} />

      {/* Halftone bg */}
      <div className="halftone-bg" />
      <Particles />

      {/* Scan line */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', opacity: 0.3 }}>
        <motion.div
          animate={{ y: ['-100%', '100vh'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
          style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--orange), transparent)' }}
        />
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '2rem clamp(1rem, 5vw, 3rem)', display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)', gap: '3rem', alignItems: 'center' }}
        className="hero-grid">
        <style>{`@media(max-width:768px){.hero-grid{grid-template-columns:1fr!important;}.hero-art{display:none!important;}}`}</style>

        {/* Left: Text */}
        <div>
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '40px', height: '3px', background: 'var(--orange)' }} />
              <span style={{ fontFamily: 'var(--font-manga)', fontSize: '0.9rem', letterSpacing: '0.3em', color: 'var(--orange)', textTransform: 'uppercase' }}>Grand Line Portfolio</span>
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
            style={{ fontFamily: 'var(--font-manga)', fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 1, letterSpacing: '0.02em', marginBottom: '0.5rem' }}>
            <span style={{ display: 'block', color: 'var(--white)' }}>AYUSH</span>
            <span style={{ display: 'block', color: 'var(--orange)' }} className="gradient-text">KUMAR</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            style={{ fontFamily: 'var(--font-manga)', fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', letterSpacing: '0.05em', marginBottom: '1.5rem', minHeight: '2.2rem' }}>
            <TypedText texts={TITLES} />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            style={{ color: 'var(--white-dim)', fontSize: '1rem', maxWidth: '480px', marginBottom: '2rem', lineHeight: 1.7 }}>
            3+ years crafting enterprise SaaS platforms at Capgemini. Building AI-powered tools with .NET, React & LangChain. Setting sail for new adventures! 🏴‍☠️
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a href="#projects" className="btn-primary"><span>⚔️ View Projects</span></a>
            <a href={`mailto:${personal.email}`} className="btn-outline">Contact Me</a>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }} className="stats-grid">
            <style>{`@media(max-width:480px){.stats-grid{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
            {stats.map((stat, i) => (
              <motion.div key={stat.label}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.1 }}
                style={{ padding: '0.75rem', borderTop: '2px solid var(--orange)', background: 'rgba(255,107,43,0.05)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '0.25rem' }}>{stat.icon}</div>
                <div style={{ fontFamily: 'var(--font-manga)', fontSize: '1.8rem', color: 'var(--orange)', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--white-dim)', lineHeight: 1.3, marginTop: '0.25rem' }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right: SVG Illustration */}
        <motion.div className="hero-art"
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 1 }}
          style={{ x: smoothX, y: smoothY, position: 'relative' }}
        >
          <div style={{ position: 'relative', borderRadius: '0', border: '3px solid rgba(255,107,43,0.4)', overflow: 'hidden', background: 'rgba(10,22,40,0.5)' }}>
            <OnePieceHero />
            {/* Overlay gradient */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(4,13,33,0.1) 0%, transparent 50%)', pointerEvents: 'none' }} />
          </div>
          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}
            style={{ position: 'absolute', top: '-15px', right: '-15px', background: 'var(--orange)', padding: '0.5rem 1rem', fontFamily: 'var(--font-manga)', fontSize: '0.9rem', color: 'var(--bg-deep)', clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
            3+ Years 🔥
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
            style={{ position: 'absolute', bottom: '-15px', left: '-15px', background: 'var(--cyan)', padding: '0.5rem 1rem', fontFamily: 'var(--font-manga)', fontSize: '0.9rem', color: 'var(--bg-deep)', clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
            Full Stack ⚡
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-manga)', fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--white-dim)', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.2, repeat: Infinity }}
          style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, var(--orange), transparent)' }} />
      </motion.div>
    </section>
  );
}
