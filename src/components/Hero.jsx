import { useEffect, useRef, useState } from 'react';
import { gsap, reduceMotion, isTouch, scrollToId } from '../hooks';
import { IMAGES, PROJECTS } from '../data';

export default function Hero({ ready }) {
  const root = useRef();
  const [time, setTime] = useState('');

  // Live Kolhapur (IST) clock for the info bar
  useEffect(() => {
    const t = () =>
      setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }));
    t();
    const id = setInterval(t, 30000);
    return () => clearInterval(id);
  }, []);

  // Mouse parallax + scroll effects
  useEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.hero__bg', {
        scale: 1.2,
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero__ui', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: '20% top', end: '70% top', scrub: true },
      });

      if (isTouch()) return;
      const layers = [
        ['.hero__bg', -14],
        ['.hero__trails', 28],
        ['.hero__name', -24],
        ['.hero__glow', 40],
        ['.hero__portrait-in', 36],
      ].map(([sel, d]) => ({
        d,
        x: gsap.quickTo(sel, 'x', { duration: 0.9, ease: 'power3' }),
        y: gsap.quickTo(sel, 'y', { duration: 0.9, ease: 'power3' }),
      }));
      const move = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(nx * l.d);
          l.y(ny * l.d * 0.6);
        });
      };
      root.current.addEventListener('mousemove', move);
    }, root);
    return () => ctx.revert();
  }, []);

  // Cinematic intro — starts when the preloader lifts
  useEffect(() => {
    if (!ready || reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero__bg', { opacity: 0, duration: 2.2, ease: 'power2.out' }, 0)
        .from('.hero__trails', { opacity: 0, duration: 2.5, ease: 'power2.out' }, 0.2)
        .from('.hero__word-in', { yPercent: 115, duration: 1.4, stagger: 0.15 }, 0.15)
        .from('.hero__portrait-in', { yPercent: 14, opacity: 0, scale: 1.06, duration: 1.6 }, 0.35)
        .from('.hero__fade', { opacity: 0, y: 24, duration: 1, stagger: 0.07, ease: 'power3.out' }, 0.9);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const toWork = (e) => {
    e.preventDefault();
    scrollToId('work');
  };

  return (
    <section id="top" className="hero" ref={root}>
      <div className="hero__bg" style={{ backgroundImage: `url(${IMAGES.heroBg})` }} />
      <div className="hero__trails" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>
      <div className="hero__vignette" aria-hidden="true" />

      <h1 className="hero__name" aria-label="Arjun Adurkar">
        <span className="hero__word" aria-hidden="true"><span className="hero__word-in">ARJUN</span></span>
        <span className="hero__word" aria-hidden="true"><span className="hero__word-in">ADURKAR</span></span>
      </h1>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__portrait">
        <img className="hero__portrait-in" src={IMAGES.portrait} alt="Portrait of Arjun Adurkar" />
      </div>

      <div className="hero__ui">
        <p className="hero__mid hero__mid--l hero__fade">
          <span className="mono">(01) Role</span>
          CREATIVE FRONTEND<br />DEVELOPER / DESIGNER
        </p>
        <p className="hero__mid hero__mid--r hero__fade">
          <span className="mono">(02) Location</span>
          BASED IN<br />KOLHAPUR, INDIA
        </p>

        <div className="hero__works hero__fade mono">
          <span className="hero__works-title">SELECTED WORKS</span>
          <ol>
            {PROJECTS.slice(0, 3).map((p) => (
              <li key={p.num}>
                <a href="#work" onClick={toWork}>{p.num} — {p.short}</a>
              </li>
            ))}
          </ol>
        </div>

        <div className="hero__cta hero__fade">
          <p className="mono">
            I BUILD DIGITAL EXPERIENCES<br />THAT COMBINE CODE,<br />DESIGN AND MOTION.
          </p>
          <a href="#work" className="btn btn--solid" onClick={toWork} data-magnetic>
            EXPLORE MY WORK <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="hero__bar mono hero__fade">
        <span className="avail"><i aria-hidden="true" /> AVAILABLE FOR WORK</span>
        <span className="hero__bar-mid">KOLHAPUR · {time} IST · 16.70°N 74.24°E</span>
        <span>B.TECH COMPUTER SCIENCE <b aria-hidden="true">↓</b></span>
      </div>
    </section>
  );
}
