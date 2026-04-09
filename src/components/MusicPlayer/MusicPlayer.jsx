import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Web Audio API - generates a dramatic ambient soundtrack
function createAudioEngine(ctx) {
  const master = ctx.createGain();
  master.gain.value = 0.3;
  master.connect(ctx.destination);

  // Drone bass note
  const createDrone = (freq, gain) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 300;
    osc.frequency.value = freq;
    osc.type = 'sawtooth';
    g.gain.value = gain;
    osc.connect(filter);
    filter.connect(g);
    g.connect(master);
    osc.start();
    return { osc, g };
  };

  // Melody notes
  const playMelody = () => {
    const notes = [110, 130.81, 146.83, 164.81, 196, 220, 164.81, 130.81];
    let time = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq * 3;
      filter.Q.value = 2;
      osc.type = 'sine';
      osc.frequency.value = freq * 2;
      env.gain.setValueAtTime(0, time + i * 0.8);
      env.gain.linearRampToValueAtTime(0.15, time + i * 0.8 + 0.05);
      env.gain.exponentialRampToValueAtTime(0.001, time + i * 0.8 + 1.2);
      osc.connect(filter);
      filter.connect(env);
      env.connect(master);
      osc.start(time + i * 0.8);
      osc.stop(time + i * 0.8 + 1.5);
    });
    setTimeout(playMelody, (notes.length * 0.8 + 1) * 1000);
  };

  // Reverb via convolver
  const createReverb = () => {
    const convolver = ctx.createConvolver();
    const length = ctx.sampleRate * 2;
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = impulse.getChannelData(c);
      for (let i = 0; i < length; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
      }
    }
    convolver.buffer = impulse;
    convolver.connect(master);
    return convolver;
  };

  const d1 = createDrone(55, 0.08);
  const d2 = createDrone(82.41, 0.05);
  const d3 = createDrone(41, 0.1);
  createReverb();
  playMelody();

  return {
    setVolume: (v) => { master.gain.value = v * 0.4; },
    getNodes: () => [d1, d2, d3],
  };
}

const TRACKS = [
  { name: 'Grand Line Ambience', desc: 'Epic ocean voyage' },
  { name: 'Straw Hat Crew', desc: 'Adventure awaits' },
  { name: 'Will of D', desc: 'The determined spirit' },
];

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [expanded, setExpanded] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [visualData, setVisualData] = useState(Array(12).fill(4));
  const ctxRef = useRef(null);
  const engineRef = useRef(null);
  const animRef = useRef(null);

  const startAudio = useCallback(async () => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume();
    }
    if (!engineRef.current) {
      engineRef.current = createAudioEngine(ctxRef.current);
    }
    engineRef.current.setVolume(volume);
  }, [volume]);

  const togglePlay = async () => {
    if (!playing) {
      await startAudio();
      setPlaying(true);
      animateVisualizer();
    } else {
      if (ctxRef.current) ctxRef.current.suspend();
      setPlaying(false);
      cancelAnimationFrame(animRef.current);
      setVisualData(Array(12).fill(4));
    }
  };

  const animateVisualizer = () => {
    const tick = () => {
      setVisualData(prev => prev.map((_, i) => {
        const base = 4 + Math.sin(Date.now() / 300 + i * 0.8) * 8;
        const rand = Math.random() * 6;
        return Math.max(4, Math.min(28, base + rand));
      }));
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (engineRef.current) engineRef.current.setVolume(volume);
  }, [volume]);

  useEffect(() => () => { cancelAnimationFrame(animRef.current); }, []);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.6, type: 'spring' }}
      style={{
        position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 9999,
        background: 'rgba(4,13,33,0.95)', border: '2px solid var(--orange)',
        backdropFilter: 'blur(20px)',
        clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
        boxShadow: playing ? '0 0 20px rgba(255,107,43,0.4)' : 'none',
        transition: 'box-shadow 0.3s',
      }}
    >
      {/* Collapsed view */}
      <div style={{ padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: '220px' }}>
        {/* Play/Pause */}
        <motion.button
          onClick={togglePlay}
          whileTap={{ scale: 0.9 }}
          style={{ width: '36px', height: '36px', background: playing ? 'var(--orange)' : 'rgba(255,107,43,0.15)', border: `2px solid var(--orange)`, borderRadius: '50%', cursor: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', flexShrink: 0 }}
        >
          {playing ? '⏸' : '▶'}
        </motion.button>

        {/* Track info */}
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ fontFamily: 'var(--font-manga)', fontSize: '0.8rem', color: 'var(--white)', letterSpacing: '0.03em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {TRACKS[trackIdx].name}
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--white-dim)' }}>{TRACKS[trackIdx].desc}</div>
        </div>

        {/* Visualizer bars */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '28px' }}>
          {visualData.map((h, i) => (
            <motion.div key={i} animate={{ height: `${h}px` }} transition={{ duration: 0.1 }}
              style={{ width: '3px', background: i % 3 === 0 ? 'var(--orange)' : i % 3 === 1 ? 'var(--gold)' : 'var(--cyan)', borderRadius: '1px', opacity: playing ? 1 : 0.3 }} />
          ))}
        </div>

        {/* Expand toggle */}
        <button onClick={() => setExpanded(!expanded)} style={{ background: 'none', border: 'none', color: 'var(--white-dim)', cursor: 'none', fontSize: '0.75rem', padding: '0.2rem', flexShrink: 0 }}>
          {expanded ? '▼' : '▲'}
        </button>
      </div>

      {/* Expanded controls */}
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,107,43,0.2)' }}>
            <div style={{ padding: '0.75rem 1rem' }}>
              {/* Volume */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--orange)' }}>🔊</span>
                <input type="range" min="0" max="1" step="0.05" value={volume} onChange={e => setVolume(parseFloat(e.target.value))}
                  style={{ flex: 1, accentColor: 'var(--orange)', cursor: 'none', height: '4px' }} />
                <span style={{ fontSize: '0.72rem', color: 'var(--white-dim)', width: '28px', textAlign: 'right' }}>{Math.round(volume * 100)}%</span>
              </div>
              {/* Track select */}
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {TRACKS.map((t, i) => (
                  <button key={i} onClick={() => setTrackIdx(i)}
                    style={{ flex: 1, background: trackIdx === i ? 'rgba(255,107,43,0.2)' : 'transparent', border: `1px solid ${trackIdx === i ? 'var(--orange)' : 'rgba(255,107,43,0.2)'}`, color: trackIdx === i ? 'var(--orange)' : 'var(--white-dim)', fontSize: '0.65rem', padding: '0.3rem', cursor: 'none', fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    {i + 1}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.62rem', color: 'var(--white-dim)', marginTop: '0.5rem', opacity: 0.6 }}>
                🎵 Generative ambient music
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
