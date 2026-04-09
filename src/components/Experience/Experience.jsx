import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experiences } from '../../data/portfolio';

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="experience" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1rem, 5vw, 3rem)', position: 'relative', overflow: 'hidden' }} ref={ref}>
      {/* BG */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 50%, rgba(255,107,43,0.04) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '4rem' }}>
          <span className="section-tag">Arc 03 — The Journey</span>
          <h2 className="section-title">Work <span>Experience</span></h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Timeline spine */}
          <div style={{ position: 'absolute', left: 'clamp(20px, 4vw, 40px)', top: 0, bottom: 0, width: '3px', background: 'linear-gradient(to bottom, var(--orange), rgba(255,107,43,0.2))', borderRadius: '2px' }} />

          {experiences.map((exp, i) => (
            <motion.div key={exp.id}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              style={{ position: 'relative', paddingLeft: 'clamp(60px, 8vw, 90px)', marginBottom: '3rem' }}
            >
              {/* Timeline dot */}
              <div style={{ position: 'absolute', left: 'calc(clamp(20px, 4vw, 40px) - 9px)', top: '24px', width: '21px', height: '21px', background: exp.color, border: '3px solid var(--bg-deep)', borderRadius: '50%', zIndex: 1 }}>
                <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }} transition={{ duration: 2, repeat: Infinity }}
                  style={{ position: 'absolute', inset: '-6px', border: `2px solid ${exp.color}`, borderRadius: '50%' }} />
              </div>

              {/* Arc label */}
              <div style={{ fontFamily: 'var(--font-manga)', fontSize: '0.75rem', letterSpacing: '0.2em', color: exp.color, textTransform: 'uppercase', marginBottom: '0.5rem', opacity: 0.8 }}>
                ⚓ {exp.arc}
              </div>

              {/* Card */}
              <div style={{ background: 'rgba(10,22,40,0.8)', border: `2px solid ${expanded === exp.id ? exp.color : 'rgba(255,107,43,0.15)'}`, position: 'relative', overflow: 'hidden', transition: 'border-color 0.3s' }}>
                {/* Card top accent */}
                <div style={{ height: '4px', background: `linear-gradient(90deg, ${exp.color}, transparent)` }} />

                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.5rem', letterSpacing: '0.03em', color: 'var(--white)', marginBottom: '0.25rem' }}>
                        {exp.role}
                      </h3>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: exp.color, fontWeight: 700 }}>
                        {exp.company}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-manga)', fontSize: '0.85rem', letterSpacing: '0.05em', color: 'var(--white-dim)', background: 'rgba(255,107,43,0.08)', padding: '0.3rem 0.75rem', border: '1px solid rgba(255,107,43,0.2)', whiteSpace: 'nowrap' }}>
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                    {exp.tags.map(tag => (
                      <span key={tag} style={{ padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: '0.75rem', color: 'var(--white-dim)', fontWeight: 600 }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Toggle expand */}
                  <button onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
                    style={{ background: 'none', border: 'none', cursor: 'none', color: exp.color, fontFamily: 'var(--font-manga)', fontSize: '0.9rem', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: 0 }}>
                    {expanded === exp.id ? '▲ Hide Details' : '▼ Show Details'}
                  </button>

                  <AnimatePresence>
                    {expanded === exp.id && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }}
                        style={{ overflow: 'hidden' }}>
                        <div style={{ paddingTop: '1rem', borderTop: `1px solid rgba(255,107,43,0.15)`, marginTop: '1rem' }}>
                          {exp.points.map((point, pi) => (
                            <motion.div key={pi}
                              initial={{ opacity: 0, x: -15 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: pi * 0.05 }}
                              style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start' }}
                            >
                              <span style={{ color: exp.color, flexShrink: 0, marginTop: '0.2rem', fontSize: '0.8rem' }}>⚔️</span>
                              <p style={{ fontSize: '0.9rem', color: 'var(--white-dim)', lineHeight: 1.7 }}>{point}</p>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Manga corner */}
                <div style={{ position: 'absolute', top: 0, right: 0, borderLeft: `30px solid transparent`, borderTop: `30px solid ${exp.color}22` }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          style={{ marginTop: '4rem', paddingLeft: 'clamp(60px, 8vw, 90px)', position: 'relative' }}
        >
          <div style={{ position: 'absolute', left: 'calc(clamp(20px, 4vw, 40px) - 9px)', top: '24px', width: '21px', height: '21px', background: 'var(--cyan)', border: '3px solid var(--bg-deep)', borderRadius: '50%' }} />
          <div style={{ fontFamily: 'var(--font-manga)', fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--cyan)', textTransform: 'uppercase', marginBottom: '0.5rem', opacity: 0.8 }}>
            📚 Origin Arc
          </div>
          <div style={{ background: 'rgba(10,22,40,0.8)', border: '2px solid rgba(0,212,255,0.2)', padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ height: '4px', background: 'linear-gradient(90deg, var(--cyan), transparent)', marginBottom: '1rem', position: 'absolute', top: 0, left: 0, right: 0 }} />
            <div style={{ paddingTop: '0.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.3rem', color: 'var(--white)', marginBottom: '0.25rem' }}>
                B.Tech — Electronics & Communication Engineering
              </h3>
              <div style={{ color: 'var(--cyan)', fontWeight: 700, marginBottom: '0.25rem' }}>JECRC, Jaipur</div>
              <div style={{ color: 'var(--white-dim)', fontSize: '0.9rem' }}>2018 – 2022 · SGPA: 7.8</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
