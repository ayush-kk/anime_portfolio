import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects } from '../../data/portfolio';

const FILTERS = ['All', 'Professional', 'Personal'];

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(14,30,53,0.95)' : 'rgba(10,22,40,0.8)',
        border: `2px solid ${hovered ? project.color : 'rgba(255,107,43,0.15)'}`,
        position: 'relative', overflow: 'hidden',
        transition: 'all 0.3s ease', cursor: 'none',
        display: 'flex', flexDirection: 'column',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {/* Top color bar */}
      <div style={{ height: '5px', background: `linear-gradient(90deg, ${project.color}, ${project.color}44)`, flexShrink: 0 }} />

      {/* Arc label */}
      <div style={{ position: 'absolute', top: '12px', right: '12px', fontFamily: 'var(--font-manga)', fontSize: '0.65rem', letterSpacing: '0.2em', color: project.color, background: `${project.color}15`, padding: '0.2rem 0.5rem', border: `1px solid ${project.color}33`, textTransform: 'uppercase', opacity: 0.9 }}>
        {project.arc}
      </div>

      {/* Card content */}
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Icon + Name */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.75rem' }}>
          <div style={{ fontSize: '2rem', flexShrink: 0 }}>{project.icon}</div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.3rem', letterSpacing: '0.03em', color: 'var(--white)', lineHeight: 1.2, marginBottom: '0.2rem' }}>{project.name}</h3>
            <div style={{ fontSize: '0.8rem', color: project.color, fontWeight: 700 }}>{project.subtitle}</div>
          </div>
        </div>

        <p style={{ fontSize: '0.87rem', color: 'var(--white-dim)', lineHeight: 1.7, marginBottom: '1rem', flex: 1 }}>{project.description}</p>

        {/* Highlights (shown on hover) */}
        <AnimatePresence>
          {hovered && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}
              style={{ overflow: 'hidden', marginBottom: '1rem' }}>
              <div style={{ paddingTop: '0.5rem', borderTop: `1px solid ${project.color}33` }}>
                {project.highlights.map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span style={{ color: project.color, fontSize: '0.75rem', flexShrink: 0 }}>▶</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--white)', fontWeight: 600 }}>{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
          {project.tags.slice(0, 5).map(tag => (
            <span key={tag} style={{ padding: '0.18rem 0.5rem', background: `${project.color}12`, border: `1px solid ${project.color}30`, fontSize: '0.72rem', color: 'var(--white-dim)', fontWeight: 600 }}>{tag}</span>
          ))}
          {project.tags.length > 5 && <span style={{ fontSize: '0.72rem', color: 'var(--white-dim)', padding: '0.18rem 0.5rem', background: 'rgba(255,255,255,0.04)' }}>+{project.tags.length - 5}</span>}
        </div>

        {/* Period + Links */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--white-dim)', fontFamily: 'var(--font-manga)', letterSpacing: '0.05em' }}>{project.period}</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer"
                style={{ padding: '0.3rem 0.7rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.78rem', color: 'var(--white-dim)', textDecoration: 'none', fontWeight: 600, transition: 'all 0.2s' }}
                onMouseEnter={e => { e.target.style.borderColor = project.color; e.target.style.color = project.color; }}
                onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.color = 'var(--white-dim)'; }}>
                ⬡ GitHub
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer"
                style={{ padding: '0.3rem 0.7rem', background: `${project.color}22`, border: `1px solid ${project.color}44`, fontSize: '0.78rem', color: project.color, textDecoration: 'none', fontWeight: 600 }}>
                ↗ Live
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Category badge (bottom left) */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, background: `${project.color}22`, padding: '0.2rem 0.75rem', fontSize: '0.65rem', color: project.color, fontFamily: 'var(--font-manga)', letterSpacing: '0.1em', textTransform: 'uppercase', borderTop: `1px solid ${project.color}33`, borderRight: `1px solid ${project.color}33` }}>
        {project.category}
      </div>

      {/* Hover particle */}
      <AnimatePresence>
        {hovered && [0,1,2].map(i => (
          <motion.div key={i}
            initial={{ opacity: 1, x: Math.random() * 100 + '%', y: '100%', scale: 1 }}
            animate={{ y: '-20%', opacity: 0, scale: 0 }}
            exit={{}}
            transition={{ duration: 0.8, delay: i * 0.15 }}
            style={{ position: 'absolute', bottom: 0, width: '4px', height: '4px', borderRadius: '50%', background: project.color, pointerEvents: 'none' }}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1rem, 5vw, 3rem)', background: 'rgba(14,30,53,0.3)', position: 'relative', overflow: 'hidden' }} ref={ref}>
      {/* BG line pattern */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.03 }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {Array.from({length:10}).map((_,i) => <line key={i} x1={i*120} y1="0" x2={i*120} y2="800" stroke="var(--orange)" strokeWidth="1" />)}
        {Array.from({length:8}).map((_,i) => <line key={i} x1="0" y1={i*100} x2="1200" y2={i*100} stroke="var(--orange)" strokeWidth="1" />)}
      </svg>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: '3rem' }}>
          <span className="section-tag">Arc 04 — The Adventures</span>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <p style={{ color: 'var(--white-dim)', marginTop: '1rem' }}>Each project is a new island to conquer.</p>
        </motion.div>

        {/* Filter */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'var(--orange)' : 'transparent',
                color: filter === f ? 'var(--bg-deep)' : 'var(--white-dim)',
                border: `2px solid ${filter === f ? 'var(--orange)' : 'rgba(255,107,43,0.3)'}`,
                padding: '0.4rem 1.2rem',
                fontFamily: 'var(--font-manga)', fontSize: '1rem',
                letterSpacing: '0.05em', cursor: 'none',
                transition: 'all 0.2s', clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
              }}>
              {f}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div key={filter}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} inView={inView} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
