import { useEffect, useRef, useState } from 'react';
import { gsap, useReveal } from '../hooks';
import { PROJECTS, isPlaceholder } from '../data';
import { Words } from './UI';

// ============================================================
// PROJECT STATUS
// ============================================================

const PROJECT_STATUS = {
  '01': {
    label: 'FULL-STACK PROJECT',
    color: '#ff451a',
    type: 'DEVELOPMENT PROJECT',
  },

  '02': {
    label: 'CLIENT PROJECT',
    color: '#35e88a',
    type: 'REAL-WORLD CLIENT',
  },

  '03': {
    label: 'REACT APPLICATION',
    color: '#9255ff',
    type: 'FRONTEND PROJECT',
  },

  '04': {
    label: 'FULL-STACK DEMO',
    color: '#568dff',
    type: 'DEVELOPMENT PROJECT',
  },

  '05': {
    label: 'FINAL YEAR PROJECT',
    color: '#f5c451',
    type: 'ACADEMIC GROUP PROJECT',
  },
};

// ============================================================
// PROJECT LINK BUTTON
// ============================================================

function LinkBtn({ href, label, fallback = 'NOT AVAILABLE' }) {
  if (isPlaceholder(href)) {
    return (
      <span
        className="btn btn--sm is-placeholder"
        aria-disabled="true"
      >
        {fallback}
      </span>
    );
  }

  const external = /^https?:/i.test(href);

  return (
    <a
      className="btn btn--sm"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      data-magnetic
    >
      {label}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

// ============================================================
// PROJECT IMAGE
// ============================================================

function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="proj__fallback">
        <span className="mono">
          PROJECT / {project.num}
        </span>

        <strong className="display">
          {project.short}
        </strong>

        <span className="mono">
          PREVIEW NOT AVAILABLE
        </span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.name} application screenshot`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

// ============================================================
// MAIN PROJECTS COMPONENT
// ============================================================

export default function Projects() {
  const wrap = useRef(null);
  const section = useRef(null);
  const track = useRef(null);
  const trig = useRef(null);

  const [open, setOpen] = useState(null);

  useReveal(wrap);

  // ==========================================================
  // DESKTOP HORIZONTAL SCROLL
  // ==========================================================

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        if (!track.current || !section.current) return;

        const dist = () =>
          Math.max(
            0,
            track.current.scrollWidth - section.current.clientWidth
          );

        if (dist() === 0) return;

        const tween = gsap.to(track.current, {
          x: () => -dist(),

          ease: 'none',

          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        trig.current = {
          st: tween.scrollTrigger,
          dist,
        };

        // Project screenshot reveal animation

        const cards =
          track.current.querySelectorAll('.proj');

        cards.forEach((card) => {
          const image = card.querySelector('.proj__img');
          const screenshot = card.querySelector('.proj__img img');

          const scrollTrigger = {
            trigger: card,
            containerAnimation: tween,
            start: 'left 95%',
            toggleActions: 'play none none none',
          };

          if (image) {
            gsap.fromTo(
              image,
              {
                clipPath: 'inset(0 100% 0 0)',
              },
              {
                clipPath: 'inset(0 0% 0 0)',
                duration: 0.9,
                ease: 'expo.out',
                scrollTrigger,
              }
            );
          }

          if (screenshot) {
            gsap.fromTo(
              screenshot,
              {
                scale: 1.15,
              },
              {
                scale: 1,
                duration: 1.1,
                ease: 'expo.out',
                scrollTrigger,
              }
            );
          }
        });

        // Horizontal progress indicator

        gsap.fromTo(
          '.projects__bar i',
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            ease: 'none',

            scrollTrigger: {
              trigger: section.current,
              start: 'top top',
              end: () => `+=${dist()}`,
              scrub: true,
            },
          }
        );

        return () => {
          trig.current = null;
        };
      },
      wrap
    );

    return () => mm.revert();
  }, []);

  // ==========================================================
  // KEYBOARD NAVIGATION
  // ==========================================================

  const onFocus = (event) => {
    const current = trig.current;

    const card = event.target.closest('.proj');

    if (!current || !card) return;

    const distance = current.dist();

    if (distance <= 0) return;

    const progress = Math.min(
      1,
      Math.max(0, card.offsetLeft / distance)
    );

    window.scrollTo({
      top:
        current.st.start +
        progress * (current.st.end - current.st.start),
    });
  };

  // ==========================================================
  // CLOSE DETAILS USING ESCAPE
  // ==========================================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(null);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div id="work" ref={wrap}>
      <section
        className="projects"
        ref={section}
        aria-label="Featured development projects"
      >

        {/* SECTION HEADER */}

        <div className="projects__head">

          <div>
            <span className="mono">
              (04) Featured Development Projects
            </span>

            <h2 className="display h-lg glitch">
              <Words text="SELECTED WORK." />
            </h2>
          </div>

          <div className="projects__info mono">

            <span className="projects__count">
              {String(PROJECTS.length).padStart(2, '0')}
              {' '}FEATURED PROJECTS
            </span>

            <span className="projects__hint">
              SCROLL → / SWIPE →
            </span>

          </div>

        </div>

        {/* PROJECT TRACK */}

        <div
          className="projects__track"
          ref={track}
          onFocus={onFocus}
        >

          {PROJECTS.map((project) => {

            const isOpen = open === project.num;

            const hasLive = !isPlaceholder(project.live);

            const status = PROJECT_STATUS[project.num] || {
              label: 'WEB DEVELOPMENT',
              color: '#ff451a',
              type: 'PROJECT',
            };

            return (
              <article
                className={`proj ${isOpen ? 'proj--expanded' : ''}`}
                key={project.num}
                style={{
                  '--project-accent': status.color,
                }}
              >

                {/* PROJECT IMAGE */}

                <div
                  className="proj__img distort"
                  data-cursor=""
                >

                  <ProjectImage project={project} />

                  {/* IMAGE OVERLAY */}

                  <div
                    className="proj__image-overlay"
                    aria-hidden="true"
                  />

                  {/* PROJECT NUMBER */}

                  <span className="proj__num display">
                    {project.num}
                  </span>

                  {/* PROJECT STATUS */}

                  <span className="proj__badge mono">
                    <i aria-hidden="true" />
                    {status.label}
                  </span>

                  {/* LIVE STATUS */}

                  <span className="proj__preview-status mono">
                    {hasLive
                      ? '● DEMO LINK'
                      : '◉ SOURCE CODE AVAILABLE'}
                  </span>

                  {/* PROJECT DETAILS PANEL */}

                  <div
                    className={`proj__more ${
                      isOpen ? 'is-open' : ''
                    }`}
                    id={`more-${project.num}`}
                    aria-hidden={!isOpen}
                    tabIndex={isOpen ? 0 : -1}
                  >

                    <div className="proj__details-head">

                      <div>

                        <span className="mono">
                          PROJECT / {project.num}
                        </span>

                        <h4 className="display">
                          {project.short}
                        </h4>

                      </div>

                      <button
                        className="proj__close"
                        onClick={() => setOpen(null)}
                        tabIndex={isOpen ? 0 : -1}
                        aria-label="Close project details"
                      >
                        ×
                      </button>

                    </div>

                    <span className="mono proj__details-label">
                      KEY FEATURES & IMPLEMENTATION
                    </span>

                    <ol className="proj__details-list">

                      {project.details.map((detail, index) => (
                        <li key={index}>

                          <span className="mono">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <p>{detail}</p>

                        </li>
                      ))}

                    </ol>

                    <span className="mono proj__details-label">
                      TECHNOLOGY STACK
                    </span>

                    <ul className="mono proj__details-stack">

                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}

                    </ul>

                  </div>

                </div>

                {/* PROJECT INFORMATION */}

                <div className="proj__meta">

                  <div className="proj__category-row">

                    <span className="mono proj__cat">
                      {project.category}
                    </span>

                    <span className="mono proj__type">
                      {status.type}
                    </span>

                  </div>

                  <h3 className="display">
                    {project.name}
                  </h3>

                  <p className="proj__desc">
                    {project.description}
                  </p>

                  {/* PROJECT LIMITATIONS */}

                  {project.num === '04' && (
                    <p className="proj__notice mono">
                      DEMO NOTE: HOSTED CHECKOUT IS LIMITED.
                    </p>
                  )}

                  {project.num === '05' && (
                    <p className="proj__notice mono">
                      ACADEMIC SHOWCASE · NO PUBLIC DEPLOYMENT
                    </p>
                  )}

                  {/* TECHNOLOGY STACK */}

                  <ul className="proj__stack mono">

                    {project.stack.map((tech) => (
                      <li key={tech}>
                        {tech}
                      </li>
                    ))}

                  </ul>

                  {/* ACTION BUTTONS */}

                  <div className="proj__actions">

                    <LinkBtn
                      href={project.github}
                      label="SOURCE CODE"
                    />

                    <LinkBtn
                      href={project.live}
                      label="LIVE DEMO"
                      fallback="NOT DEPLOYED"
                    />

                    <button
                      className="btn btn--sm proj__details-btn"
                      onClick={() =>
                        setOpen(isOpen ? null : project.num)
                      }
                      aria-expanded={isOpen}
                      aria-controls={`more-${project.num}`}
                    >
                      {isOpen
                        ? 'CLOSE −'
                        : 'PROJECT DETAILS +'}
                    </button>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* SCROLL PROGRESS */}

        <div
          className="projects__bar"
          aria-hidden="true"
        >
          <i />
        </div>

      </section>
    </div>
  );
}