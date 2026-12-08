import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, reduceMotion, useReveal } from '../hooks';
import { SKILLS } from '../data';
import { Words } from './UI';

// Letters are split so each one can animate on hover (CSS only).
const Letters = ({ text }) =>
  [...text].map((c, i) => (
    <span key={i} className="ch" style={{ '--i': i }} aria-hidden="true">
      {c === ' ' ? ' ' : c}
    </span>
  ));

export default function Skills() {
  const root = useRef();
  useReveal(root);

  useEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.set('.tile', { opacity: 0, y: 50 });
      ScrollTrigger.batch('.tile', {
        start: 'top 92%',
        once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out' }),
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // Cursor-following spotlight inside each tile
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section id="skills" className="sec skills" ref={root}>
      <div className="sec__label mono" data-fade>
        <span>(03) Technical Skills</span>
        <span>Tools I work with</span>
      </div>
      <i className="sec__line" data-line />
      <h2 className="display h-lg glitch">
        <Words text="THE TOOLKIT." />
      </h2>

      <ul className="bento">
        {SKILLS.map((s, i) => (
          <li
            key={s.name}
            className={`tile ${s.cls} ${s.learning ? 'is-learning' : ''}`}
            onMouseMove={spot}
            tabIndex={0}
            aria-label={`${s.name} — ${s.group}${s.learning ? ', currently learning' : ''}`}
          >
            <span className="tile__idx mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="tile__group mono">{s.group}</span>
            <strong className="tile__name">
              <Letters text={s.name} />
            </strong>
            {s.note && <span className="tile__note mono">{s.learning ? '● ' : ''}{s.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
