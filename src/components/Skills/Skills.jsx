import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/portfolio';

const CATEGORIES = ['All', 'Backend', 'Frontend', 'Database', 'AI & GenAI', 'DevOps'];

function SkillBar({ skill, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      style={{ marginBottom: '1rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--white)' }}>{skill.name}</span>
        <span style={{ fontFamily: 'var(--font-manga)', fontSize: '0.85rem', color: skill.color, letterSpacing: '0.05em' }}>{skill.level}</span>
      </div>
      <div style={{ height: '8px', background: 'rgba(255,255,255,0.06)', position: 'relative', clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)', overflow: 'hidden' }}>
        {/* Background track marks */}
        {[25, 50, 75].map(mark => (
          <div key={mark} style={{ position: 'absolute', top: 0, bottom: 0, left: `${mark}%`, width: '1px', background: 'rgba(255,255,255,0.05)', zIndex: 1 }} />
        ))}
        <motion.div
          initial={{ width: '0%' }}
          animate={inView ? { width: `${skill.level}%` } : { width: '0%' }}
          transition={{ delay: 0.2 + index * 0.06, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          style={{ height: '100%', background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`, position: 'relative', overflow: 'hidden' }}
        >
          {/* Shimmer */}
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: 1 + index * 0.06 }}
            style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)', width: '50%' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function CategoryBadge({ category, active, onClick, color }) {
  return (
    <button onClick={onClick}
      style={{
        background: active ? 'var(--orange)' : 'transparent',
        color: active ? 'var(--bg-deep)' : 'var(--white-dim)',
        border: `2px solid ${active ? 'var(--orange)' : 'rgba(255,107,43,0.3)'}`,
        padding: '0.4rem 1rem',
        fontFamily: 'var(--font-manga)',
        fontSize: '0.9rem',
        letterSpacing: '0.05em',
        cursor: 'none',
        transition: 'all 0.2s ease',
        clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
      }}
    >
      {category}
    </button>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered = activeCategory === 'All' ? skills : skills.filter(s => s.category === activeCategory);
  const grouped = CATEGORIES.filter(c => c !== 'All').reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {});

  const catColors = {
    'Backend': 'var(--orange)',
    'Frontend': 'var(--cyan)',
    'Database': 'var(--gold)',
    'AI & GenAI': 'var(--red)',
    'DevOps': 'var(--purple)',
  };

  return (
    <section id="skills" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1rem, 5vw, 3rem)', background: 'rgba(14,30,53,0.4)', position: 'relative', overflow: 'hidden' }}>
      {/* BG decoration */}
      <div style={{ position: 'absolute', top: '-50%', right: '-20%', width: '600px', height: '600px', border: '1px solid rgba(255,107,43,0.05)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: '400px', height: '400px', border: '1px solid rgba(0,212,255,0.04)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }} ref={ref}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="section-tag">Arc 02 — Arsenal</span>
          <h2 className="section-title">Power <span>Levels</span></h2>
          <p style={{ color: 'var(--white-dim)', marginTop: '1rem', maxWidth: '500px', margin: '1rem auto 0' }}>
            Every Straw Hat has their specialty. Here's mine.
          </p>
        </div>

        {/* Category filter */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
          {CATEGORIES.map(cat => (
            <CategoryBadge key={cat} category={cat} active={activeCategory === cat} onClick={() => setActiveCategory(cat)} />
          ))}
        </div>

        {/* Skills grid */}
        {activeCategory === 'All' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '2rem' }}>
            {Object.entries(grouped).map(([category, catSkills]) => (
              <div key={category} style={{ background: 'rgba(10,22,40,0.7)', border: '1px solid rgba(255,107,43,0.15)', padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                {/* Category header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: `2px solid ${catColors[category]}22` }}>
                  <div style={{ width: '4px', height: '24px', background: catColors[category] }} />
                  <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.2rem', letterSpacing: '0.05em', color: catColors[category] }}>{category}</h3>
                  <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-manga)', fontSize: '0.8rem', color: 'var(--white-dim)', background: `${catColors[category]}22`, padding: '0.2rem 0.5rem' }}>
                    {catSkills.length} skills
                  </span>
                </div>
                {catSkills.map((skill, i) => (
                  <SkillBar key={skill.name} skill={skill} index={i} inView={inView} />
                ))}
                {/* Decorative corner */}
                <div style={{ position: 'absolute', top: 0, right: 0, width: '40px', height: '40px', borderBottom: `2px solid ${catColors[category]}44`, borderLeft: `2px solid ${catColors[category]}44` }} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ maxWidth: '700px', margin: '0 auto', background: 'rgba(10,22,40,0.7)', border: `2px solid ${catColors[activeCategory] || 'var(--orange)'}44`, padding: '2rem', position: 'relative', overflow: 'hidden' }}>
            <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.5rem', color: catColors[activeCategory] || 'var(--orange)', marginBottom: '2rem', letterSpacing: '0.05em' }}>
              {activeCategory} Skills
            </h3>
            {filtered.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} index={i} inView={inView} />
            ))}
          </div>
        )}

        {/* Tech cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          style={{ marginTop: '4rem', textAlign: 'center' }}
        >
          <p style={{ fontFamily: 'var(--font-manga)', fontSize: '1rem', letterSpacing: '0.2em', color: 'var(--white-dim)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
            Tools & Ecosystem
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            {['Git', 'GitHub', 'Postman', 'Swagger', 'Visual Studio', 'VS Code', 'Jira', 'xUnit', 'Moq', 'Vercel', 'Render', 'Supabase', 'AWS Bedrock', 'GitHub Copilot', 'SignalR', 'JWT', 'REST', 'Agile'].map((tool, i) => (
              <motion.span key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.03 }}
                whileHover={{ scale: 1.1, color: 'var(--orange)' }}
                style={{
                  padding: '0.35rem 0.9rem', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)', fontSize: '0.82rem',
                  color: 'var(--white-dim)', fontWeight: 600, cursor: 'none', transition: 'all 0.2s',
                }}
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
