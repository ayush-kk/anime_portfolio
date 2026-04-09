import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import './index.css';

import Loader from './components/Loader/Loader';
import CustomCursor from './components/Cursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import Footer from './components/Footer/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) document.body.classList.add('loading');
    else document.body.classList.remove('loading');
  }, [loaded]);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      {loaded && (
        <>
          <CustomCursor />
          <div className="halftone-bg" />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </main>
          <Footer />
          <MusicPlayer />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'rgba(10,22,40,0.95)',
                color: 'var(--white)',
                border: '1px solid rgba(255,107,43,0.3)',
                fontFamily: 'Nunito, sans-serif',
                backdropFilter: 'blur(10px)',
              },
              success: { iconTheme: { primary: '#FF6B2B', secondary: '#040D21' } },
              error: { iconTheme: { primary: '#FF2D55', secondary: '#040D21' } },
            }}
          />
        </>
      )}
    </>
  );
}
