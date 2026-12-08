import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, useReveal } from '../hooks';
import { TIMELINE } from '../data';
import { Words } from './UI';

export default function Experience() {
  const root = useRef();
  useReveal(root);

  useEffect(() => {
    if (reduceMotion()) {
      root.current.querySelectorAll('.tl__item').forEach((el) => el.classList.add('is-on'));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tl__fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 65%', end: 'bottom 65%', scrub: true } }
      );
      gsap.utils.toArray('.tl__item').forEach((el, i) => {
        gsap.from(el.querySelector('.tl__body'), {
          opacity: 0,
          x: i % 2 ? 60 : -60,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none none',
            onEnter: () => el.classList.add('is-on'),
            onLeaveBack: () => el.classList.remove('is-on'),
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="sec exp" ref={root}>
      <div className="sec__label mono" data-fade>
        <span>(06) Education & Experience</span>
        <span>Timeline</span>
      </div>
      <i className="sec__line" data-line />
      <h2 className="display h-lg glitch">
        <Words text="THE JOURNEY." />
      </h2>

      <ol className="tl">
        <div className="tl__rail" aria-hidden="true"><i className="tl__fill" /></div>
        {TIMELINE.map((t, i) => (
          <li className="tl__item" key={t.title}>
            <span className="tl__dot" aria-hidden="true" />
            <div className="tl__body">
              <span className="mono tl__type">0{i + 1} / {t.type}</span>
              <h3 className="display">{t.title}</h3>
              <p className="tl__org">{t.org}</p>
              <p className="tl__text">{t.text}</p>
              <span className="mono tl__period">{t.period}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
