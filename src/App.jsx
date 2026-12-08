import { useEffect, useState } from 'react';
import { ScrollTrigger } from './hooks';
import Cursor from './components/Cursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Showreel from './components/Showreel';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  const [ready, setReady] = useState(false); // preloader curtain starts lifting
  const [done, setDone] = useState(false); // preloader finished + removed

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !done);
    if (done) {
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    }
  }, [done]);

  // Re-measure once images/fonts finish loading so pinned sections are accurate
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <>
      <a className="skip mono" href="#about">Skip to content</a>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      {!done && <Preloader onReveal={() => setReady(true)} onDone={() => setDone(true)} />}
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Showreel />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
