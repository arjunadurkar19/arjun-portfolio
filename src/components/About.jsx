import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, useReveal } from '../hooks';
import { IMAGES, PROFILE } from '../data';
import { Words, Marquee } from './UI';

export default function About() {
  const root = useRef();
  useReveal(root);

  // Image zoom + clip reveal on scroll
  useEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__img img',
        { scale: 1.35 },
        { scale: 1, ease: 'none', scrollTrigger: { trigger: '.about__img', start: 'top bottom', end: 'bottom top', scrub: true } }
      );
      gsap.fromTo(
        '.about__img',
        { clipPath: 'inset(18% 12% 18% 12%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.about__img', start: 'top 92%', end: 'top 35%', scrub: true } }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about" ref={root}>
      <div className="sec">
        <div className="sec__label mono" data-fade>
          <span>(02) About</span>
          <span>{PROFILE.secondaryRole}</span>
        </div>
        <i className="sec__line" data-line />

        <h2 className="display h-xl glitch">
          <Words text="MORE THAN|JUST CODE." />
        </h2>

        <div className="about__grid">
          <figure className="about__img distort" data-cursor="">
            <img src={IMAGES.about} alt="Arjun Adurkar at work" loading="lazy" />
            <figcaption className="mono">FIG. 01 — KOLHAPUR, INDIA</figcaption>
          </figure>

          <div className="about__text">
            <p className="about__lead" data-fade>
              {PROFILE.tagline}
            </p>
            <p data-fade>
              I’m a creative frontend developer who loves turning ideas into interactive digital experiences. I build with React and
              GSAP, and I bring a visual designer’s eye and a video editor’s sense of timing to every interface — because great
              websites should feel like films you can touch.
            </p>
            <p data-fade>
              Outside of code I design visuals and edit video, which keeps my work focused on rhythm, motion and detail.
            </p>
            <dl className="about__facts mono" data-fade>
              <div><dt>Role</dt><dd>{PROFILE.role}</dd></div>
              <div><dt>Also</dt><dd>{PROFILE.secondaryRole}</dd></div>
              <div><dt>Education</dt><dd>{PROFILE.education}</dd></div>
              <div><dt>Status</dt><dd className="orange">{PROFILE.status}</dd></div>
            </dl>
          </div>
        </div>
      </div>

      <Marquee items={['DEVELOPER', 'DESIGNER', 'CREATOR', 'DEVELOPER']} />
    </section>
  );
}
