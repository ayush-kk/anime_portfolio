import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOAD_TEXTS = [
  "Charting the Grand Line...",
  "Hoisting the Jolly Roger...",
  "Setting sail...",
  "Ready to conquer!",
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(timer); return 100; }
        return p + (p < 60 ? 2.5 : p < 90 ? 1.5 : 0.8);
      });
    }, 40);
    const textTimer = setInterval(() => {
      setTextIndex((i) => (i + 1) % LOAD_TEXTS.length);
    }, 900);
    return () => { clearInterval(timer); clearInterval(textTimer); };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => { setDone(true); setTimeout(onComplete, 600); }, 300);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader-wrapper"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{ position: 'fixed', inset: 0, zIndex: 99998, background: 'var(--bg-deep)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
        >
          {/* Scan line */}
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--orange), transparent)', animation: 'scan 2s linear infinite', opacity: 0.4 }} />
          </div>

          {/* Background radial glow */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(255,107,43,0.1) 0%, transparent 65%)', pointerEvents: 'none' }} />

          {/* Halftone dots */}
          <div className="halftone-bg" />

          {/* Morphing SVG Logo */}
          <motion.div
            animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ marginBottom: '2.5rem', position: 'relative' }}
          >
            <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
              <defs>
                <radialGradient id="glow_grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF6B2B" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FF6B2B" stopOpacity="0" />
                </radialGradient>
                <filter id="glow_blur">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* Outer glow ring */}
              <circle cx="90" cy="90" r="85" fill="url(#glow_grad)" />
              {/* Rotating rings */}
              <motion.circle cx="90" cy="90" r="75" stroke="rgba(255,107,43,0.3)" strokeWidth="1" fill="none"
                style={{ transformOrigin: '90px 90px' }}
                animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} />
              <motion.circle cx="90" cy="90" r="62" stroke="rgba(0,212,255,0.2)" strokeWidth="1" fill="none" strokeDasharray="10 5"
                style={{ transformOrigin: '90px 90px' }}
                animate={{ rotate: -360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} />

              {/* Straw Hat SVG */}
              <motion.g
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Hat brim */}
                <ellipse cx="90" cy="105" rx="55" ry="12" fill="var(--orange)" />
                <ellipse cx="90" cy="103" rx="55" ry="10" fill="#FF8C4B" />
                {/* Hat crown */}
                <path d="M 48 103 Q 50 65 90 60 Q 130 65 132 103 Z" fill="var(--gold)" />
                <path d="M 52 101 Q 54 68 90 63 Q 126 68 128 101 Z" fill="#FFE566" />
                {/* Red ribbon */}
                <rect x="45" y="97" width="90" height="10" fill="var(--red)" rx="2" />
                <rect x="45" y="98" width="90" height="8" fill="#FF4466" rx="2" />
                {/* Ribbon knot detail */}
                <circle cx="90" cy="102" r="5" fill="#CC0033" />
              </motion.g>

              {/* Spiral/Jolly Roger hint */}
              <motion.path
                d="M 90 125 Q 85 135 80 140 Q 90 145 100 140 Q 95 135 90 125 Z"
                fill="rgba(255,107,43,0.6)"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Corner decorations */}
              {[0, 90, 180, 270].map((angle, i) => (
                <motion.line key={i}
                  x1="90" y1="15" x2="90" y2="25"
                  stroke="var(--orange)" strokeWidth="2"
                  style={{ transformOrigin: '90px 90px', transform: `rotate(${angle}deg)` }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                />
              ))}
            </svg>

            {/* Outer pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ position: 'absolute', inset: '-10px', borderRadius: '50%', border: '2px solid var(--orange)', pointerEvents: 'none' }}
            />
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ textAlign: 'center', marginBottom: '0.5rem' }}
          >
            <div style={{ fontFamily: 'var(--font-manga)', fontSize: 'clamp(2rem, 5vw, 3rem)', letterSpacing: '0.1em', color: 'var(--white)' }}>
              AYUSH <span style={{ color: 'var(--orange)' }}>KUMAR</span>
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', letterSpacing: '0.3em', color: 'var(--white-dim)', textTransform: 'uppercase', marginTop: '0.25rem' }}>
              Software Developer
            </div>
          </motion.div>

          {/* Loading text */}
          <AnimatePresence mode="wait">
            <motion.p key={textIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              style={{ fontFamily: 'var(--font-manga)', fontSize: '1rem', color: 'var(--orange)', letterSpacing: '0.1em', marginBottom: '2rem', marginTop: '1rem' }}
            >
              {LOAD_TEXTS[textIndex]}
            </motion.p>
          </AnimatePresence>

          {/* Progress bar */}
          <div style={{ width: 'min(360px, 80vw)', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--white-dim)' }}>
              <span>Loading</span>
              <span style={{ color: 'var(--orange)' }}>{Math.floor(progress)}%</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,107,43,0.15)', position: 'relative', overflow: 'hidden', clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}>
              <motion.div
                style={{ height: '100%', background: 'linear-gradient(90deg, var(--orange), var(--gold))', position: 'relative', overflow: 'hidden' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              >
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', width: '50%' }}
                />
              </motion.div>
            </div>
            {/* Manga corner marks */}
            {['0%,0', '100%,0', '0%,100%', '100%,100%'].map((pos, i) => (
              <div key={i} style={{ position: 'absolute', width: '8px', height: '8px', border: '2px solid var(--orange)', [pos.split(',')[1] === '0' ? 'top' : 'bottom']: '-6px', [pos.split(',')[0] === '0%' ? 'left' : 'right']: '-3px' }} />
            ))}
          </div>

          {/* Decorative speed lines */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.04 }} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 20 }).map((_, i) => (
              <line key={i} x1="500" y1="300" x2={Math.cos((i / 20) * Math.PI * 2) * 1500 + 500} y2={Math.sin((i / 20) * Math.PI * 2) * 900 + 300} stroke="var(--orange)" strokeWidth="2" />
            ))}
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
