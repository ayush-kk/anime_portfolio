import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import toast from 'react-hot-toast';
import { personal } from '../../data/portfolio';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    return e;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      toast.error('Please fix the errors!', { style: { background: 'var(--bg-mid)', color: 'var(--white)', border: '1px solid var(--red)' } });
      return;
    }
    setSending(true);
    toast.loading('Sending your message...', { id: 'send', style: { background: 'var(--bg-mid)', color: 'var(--white)', border: '1px solid var(--orange)' } });
    // Simulate sending
    await new Promise(r => setTimeout(r, 1800));
    setSending(false);
    toast.success('Message sent! ⚡ I\'ll reply soon!', { id: 'send', duration: 4000, style: { background: 'var(--bg-mid)', color: 'var(--white)', border: '1px solid var(--orange)' } });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputStyle = (name) => ({
    width: '100%', background: 'rgba(255,255,255,0.04)', border: `2px solid ${errors[name] ? 'var(--red)' : 'rgba(255,107,43,0.2)'}`,
    color: 'var(--white)', padding: '0.8rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem',
    outline: 'none', resize: 'vertical', transition: 'border-color 0.2s',
    ':focus': { borderColor: 'var(--orange)' },
  });

  const socials = [
    { label: 'Email', href: `mailto:${personal.email}`, icon: '📧', val: personal.email, color: 'var(--orange)' },
    { label: 'Phone', href: `tel:${personal.phone}`, icon: '📱', val: personal.phone, color: 'var(--cyan)' },
    { label: 'Portfolio', href: personal.portfolio, icon: '🌐', val: 'portfolio-1sod.vercel.app', color: 'var(--purple)' },
  ];

  return (
    <section id="contact" style={{ padding: 'clamp(4rem, 8vw, 8rem) clamp(1rem, 5vw, 3rem)', position: 'relative', overflow: 'hidden' }} ref={ref}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,107,43,0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">Arc 05 — Nakama</span>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p style={{ color: 'var(--white-dim)', marginTop: '1rem', maxWidth: '500px', margin: '1rem auto 0' }}>
            Every great crew needs the right people. Let's build something legendary together! 🏴‍☠️
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: '3rem', alignItems: 'start' }} className="contact-grid">
          <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important;}}`}</style>

          {/* Left: Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}>
            <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.5rem', letterSpacing: '0.05em', color: 'var(--white)', marginBottom: '1.5rem' }}>
              Get In Touch ⚔️
            </h3>
            <p style={{ color: 'var(--white-dim)', lineHeight: 1.8, marginBottom: '2rem' }}>
              Open to exciting opportunities, collaborations, and new adventures. Whether you want to discuss a project, a job opportunity, or just chat about tech — I'm all ears!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {socials.map(s => (
                <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(255,107,43,0.15)', textDecoration: 'none', transition: 'all 0.2s', position: 'relative', overflow: 'hidden' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = s.color; e.currentTarget.style.background = 'rgba(10,22,40,0.95)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,107,43,0.15)'; e.currentTarget.style.background = 'rgba(10,22,40,0.8)'; }}>
                  <span style={{ fontSize: '1.5rem' }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: s.color, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{s.label}</div>
                    <div style={{ fontSize: '0.87rem', color: 'var(--white)', fontWeight: 600 }}>{s.val}</div>
                  </div>
                  <div style={{ marginLeft: 'auto', color: s.color, opacity: 0.6 }}>→</div>
                </a>
              ))}
            </div>

            {/* Availability badge */}
            <div style={{ padding: '1rem', background: 'rgba(0,255,136,0.05)', border: '1px solid rgba(0,255,136,0.2)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00FF88' }} />
                <motion.div animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 2, repeat: Infinity }}
                  style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#00FF88' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#00FF88', fontWeight: 700 }}>Open to Opportunities</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--white-dim)' }}>Full-time · Contract · Collaboration</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <form onSubmit={handleSubmit} style={{ background: 'rgba(10,22,40,0.8)', border: '2px solid rgba(255,107,43,0.2)', padding: '2rem', position: 'relative', overflow: 'hidden' }} noValidate>
              {/* Form top accent */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, var(--orange), var(--gold), var(--orange))', backgroundSize: '200% auto', animation: 'shimmer 3s linear infinite' }} />

              <h3 style={{ fontFamily: 'var(--font-manga)', fontSize: '1.3rem', letterSpacing: '0.05em', color: 'var(--white)', marginBottom: '1.5rem', paddingTop: '0.25rem' }}>
                Send a Message 📜
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }} className="form-two-col">
                <style>{`@media(max-width:480px){.form-two-col{grid-template-columns:1fr!important;}}`}</style>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" style={inputStyle('name')}
                    onFocus={e => e.target.style.borderColor = 'var(--orange)'}
                    onBlur={e => e.target.style.borderColor = errors.name ? 'var(--red)' : 'rgba(255,107,43,0.2)'} />
                  {errors.name && <span style={{ fontSize: '0.72rem', color: 'var(--red)', marginTop: '0.25rem', display: 'block' }}>{errors.name}</span>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" style={inputStyle('email')}
                    onFocus={e => e.target.style.borderColor = 'var(--orange)'}
                    onBlur={e => e.target.style.borderColor = errors.email ? 'var(--red)' : 'rgba(255,107,43,0.2)'} />
                  {errors.email && <span style={{ fontSize: '0.72rem', color: 'var(--red)', marginTop: '0.25rem', display: 'block' }}>{errors.email}</span>}
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" style={inputStyle('subject')}
                  onFocus={e => e.target.style.borderColor = 'var(--orange)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,107,43,0.2)'} />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about the project, opportunity, or just say hi!" rows={5} style={{ ...inputStyle('message'), resize: 'vertical' }}
                  onFocus={e => e.target.style.borderColor = 'var(--orange)'}
                  onBlur={e => e.target.style.borderColor = errors.message ? 'var(--red)' : 'rgba(255,107,43,0.2)'} />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  {errors.message ? <span style={{ fontSize: '0.72rem', color: 'var(--red)', marginTop: '0.25rem' }}>{errors.message}</span> : <span />}
                  <span style={{ fontSize: '0.72rem', color: 'var(--white-dim)', marginTop: '0.25rem' }}>{form.message.length}/500</span>
                </div>
              </div>

              <button type="submit" disabled={sending} className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', opacity: sending ? 0.7 : 1, fontSize: '1.1rem', padding: '1rem' }}>
                <span>{sending ? '⏳ Sending...' : '🚀 Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
