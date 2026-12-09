import { useEffect, useRef, useState } from 'react';
import { gsap, reduceMotion, isTouch, scrollToId } from '../hooks';
import { IMAGES, PROJECTS } from '../data';

export default function Hero({ ready }) {
  const root = useRef(null);
  const [time, setTime] = useState('');

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 30000);

    return () => clearInterval(interval);
  }, []);

  // Mouse Parallax & Scroll Animations
  useEffect(() => {
    const element = root.current;

    if (!element || reduceMotion()) return;

    let handleMouse;

    const ctx = gsap.context(() => {
      gsap.to('.hero__bg', {
        scale: 1.2,
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero__ui', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: '20% top',
          end: '70% top',
          scrub: true,
        },
      });

      if (isTouch()) return;

      const layers = [
        ['.hero__bg', -14],
        ['.hero__trails', 28],
        ['.hero__name', -24],
        ['.hero__glow', 40],
        ['.hero__portrait-in', 36],
      ].map(([selector, depth]) => ({
        depth,

        x: gsap.quickTo(selector, 'x', {
          duration: 0.9,
          ease: 'power3',
        }),

        y: gsap.quickTo(selector, 'y', {
          duration: 0.9,
          ease: 'power3',
        }),
      }));

      handleMouse = (event) => {
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;

        layers.forEach((layer) => {
          layer.x(nx * layer.depth);
          layer.y(ny * layer.depth * 0.6);
        });
      };

      element.addEventListener('mousemove', handleMouse);
    }, element);

    return () => {
      if (handleMouse) {
        element.removeEventListener('mousemove', handleMouse);
      }

      ctx.revert();
    };
  }, []);

  // Cinematic Intro
  useEffect(() => {
    if (!ready || reduceMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: {
            ease: 'expo.out',
          },
        })

        .from(
          '.hero__bg',
          {
            opacity: 0,
            duration: 1.5,
            ease: 'power2.out',
          },
          0
        )

        .from(
          '.hero__trails',
          {
            opacity: 0,
            duration: 1.8,
          },
          0.1
        )

        .from(
          '.hero__word-in',
          {
            yPercent: 115,
            duration: 1.2,
            stagger: 0.12,
          },
          0.15
        )

        .from(
          '.hero__portrait-in',
          {
            yPercent: 14,
            opacity: 0,
            scale: 1.06,
            duration: 1.3,
          },
          0.25
        )

        .from(
          '.hero__fade',
          {
            opacity: 0,
            y: 24,
            duration: 0.8,
            stagger: 0.06,
            ease: 'power3.out',
          },
          0.65
        );
    }, root);

    return () => ctx.revert();
  }, [ready]);

  const toWork = (event) => {
    event.preventDefault();
    scrollToId('work');
  };

  return (
    <section id="top" className="hero" ref={root}>

      {/* Background */}

      <div
        className="hero__bg"
        style={{
          backgroundImage: `url(${IMAGES.heroBg})`,
        }}
      />

      <div className="hero__trails" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <div
        className="hero__vignette"
        aria-hidden="true"
      />

      {/* Main Name */}

      <h1
        className="hero__name"
        aria-label="Arjun Adurkar"
      >
        <span className="hero__word" aria-hidden="true">
          <span className="hero__word-in">
            ARJUN
          </span>
        </span>

        <span className="hero__word" aria-hidden="true">
          <span className="hero__word-in">
            ADURKAR
          </span>
        </span>
      </h1>

      {/* Portrait */}

      <div
        className="hero__glow"
        aria-hidden="true"
      />

      <div className="hero__portrait">
        <img
          className="hero__portrait-in"
          src={IMAGES.portrait}
          alt="Arjun Adurkar, Frontend Developer"
          fetchPriority="high"
        />
      </div>

      {/* Professional Information */}

      <div className="hero__ui">

        <p className="hero__mid hero__mid--l hero__fade">

          <span className="mono">
            (01) PROFESSIONAL ROLE
          </span>

          FRONTEND DEVELOPER
          <br />
          REACT.JS DEVELOPER
          <br />
          ASPIRING FULL-STACK ENGINEER

        </p>

        <p className="hero__mid hero__mid--r hero__fade">

          <span className="mono">
            (02) EXPERIENCE
          </span>

          11 MONTHS
          <br />
          INTERNSHIP EXPERIENCE

        </p>

        {/* Featured Projects */}

        <div className="hero__works hero__fade mono">

          <span className="hero__works-title">
            05 — DEVELOPMENT PROJECTS
          </span>

          <ol>
            {PROJECTS.slice(0, 3).map((project) => (
              <li key={project.num}>
                <a
                  href="#work"
                  onClick={toWork}
                >
                  {project.num} — {project.short}
                </a>
              </li>
            ))}
          </ol>

        </div>

        {/* Call To Action */}

        <div className="hero__cta hero__fade">

          <p className="mono">
            BUILDING MODERN WEB APPLICATIONS
            <br />
            WITH REACT, REST APIS
            <br />
            AND FULL-STACK TECHNOLOGIES.
          </p>

          <a
            href="#work"
            className="btn btn--solid"
            onClick={toWork}
            data-magnetic
          >
            EXPLORE MY PROJECTS
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </div>

      {/* Bottom Information Bar */}

      <div className="hero__bar mono hero__fade">

        <span className="avail">
          <i aria-hidden="true" />
          OPEN TO WORK
        </span>

        <span className="hero__bar-mid">
          KOLHAPUR, INDIA · {time} IST
        </span>

        <span>
          B.TECH COMPUTER SCIENCE
          <b aria-hidden="true"> ↓</b>
        </span>

      </div>

    </section>
  );
}