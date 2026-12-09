import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, useReveal } from '../hooks';
import { IMAGES, PROFILE } from '../data';
import { Words, Marquee } from './UI';

export default function About() {
  const root = useRef(null);

  useReveal(root);

  // Image zoom and scroll reveal
  useEffect(() => {
    if (reduceMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__img img',
        {
          scale: 1.25,
        },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__img',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.about__img',
        {
          clipPath: 'inset(12% 8% 12% 8%)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__img',
            start: 'top 92%',
            end: 'top 35%',
            scrub: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about" ref={root}>
      <div className="sec">

        {/* Section Label */}

        <div className="sec__label mono" data-fade>
          <span>(02) About Me</span>
          <span>Frontend & Full-Stack Development</span>
        </div>

        <i className="sec__line" data-line />

        {/* Main Heading */}

        <h2 className="display h-xl glitch">
          <Words text="BUILT TO|DEVELOP." />
        </h2>

        <div className="about__grid">

          {/* Profile Image */}

          <figure
            className="about__img distort"
            data-cursor=""
          >
            <img
              src={IMAGES.about}
              alt="Portrait of Arjun Adurkar"
              loading="lazy"
            />

            <figcaption className="mono">
              FIG. 01 — KOLHAPUR, INDIA
            </figcaption>
          </figure>

          {/* Professional Introduction */}

          <div className="about__text">

            <p className="about__lead" data-fade>
              Building modern web applications with
              clean code, intuitive interfaces and
              practical engineering solutions.
            </p>

            <p data-fade>
              I'm Arjun Adurkar, a Frontend Developer
              with a B.Tech background in Computer Science
              and Engineering from Sanjay Ghodawat University.
              I focus on developing responsive, interactive
              and user-friendly web applications using
              React.js, JavaScript and modern web technologies.
            </p>

            <p data-fade>
              With 11 months of combined internship experience
              at Plato Minds and Soft Tech Innovations,
              I have gained practical experience in frontend
              development, reusable components, React Hooks,
              REST API integration, CRUD operations and
              backend development fundamentals.
            </p>

            <p data-fade>
              My project portfolio includes full-stack
              e-commerce applications, a real-world corporate
              client website, a movie discovery platform and
              an academic travel recommendation system.
              These projects have strengthened my understanding
              of application architecture, database integration
              and web deployment.
            </p>

            <p data-fade>
              I am currently expanding my backend development
              skills with Node.js and working towards becoming
              a proficient Full-Stack Developer. I am open to
              opportunities where I can contribute, collaborate
              and grow as a software developer.
            </p>

            {/* Professional Information */}

            <dl className="about__facts mono" data-fade>

              <div>
                <dt>Role</dt>
                <dd>{PROFILE.role}</dd>
              </div>

              <div>
                <dt>Specialization</dt>
                <dd>React.js & Web Development</dd>
              </div>

              <div>
                <dt>Experience</dt>
                <dd>11 Months — Internships</dd>
              </div>

              <div>
                <dt>Projects</dt>
                <dd>05 Featured Development Projects</dd>
              </div>

              <div>
                <dt>Client Work</dt>
                <dd>BVR Insurance Broking</dd>
              </div>

              <div>
                <dt>Education</dt>
                <dd>{PROFILE.education}</dd>
              </div>

              <div>
                <dt>Location</dt>
                <dd>{PROFILE.location}</dd>
              </div>

              <div>
                <dt>Status</dt>
                <dd className="orange">
                  {PROFILE.status}
                </dd>
              </div>

            </dl>

          </div>
        </div>
      </div>

      {/* Animated Technology Marquee */}

      <Marquee
        items={[
          'REACT.JS',
          'JAVASCRIPT',
          'DEVELOPMENT',
          'REST API',
          'FULL STACK',
          'WEB ENGINEERING',
        ]}
      />

    </section>
  );
}