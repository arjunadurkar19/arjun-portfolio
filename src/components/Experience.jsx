import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, useReveal } from '../hooks';
import { TIMELINE, PROJECTS } from '../data';
import { Words } from './UI';

// ==========================================================
// CAREER STATISTICS
// ==========================================================

const STATS = [
  {
    value: '11',
    unit: 'MONTHS',
    label: 'Combined Internship Experience',
  },
  {
    value: String(
      TIMELINE.filter(
        (item) => item.type === 'Internship'
      ).length
    ).padStart(2, '0'),
    unit: '',
    label: 'Technical Internships',
  },
  {
    value: String(PROJECTS.length).padStart(2, '0'),
    unit: '',
    label: 'Featured Development Projects',
  },
  {
    value: '01',
    unit: '',
    label: 'Real-World Client Project',
  },
];

// ==========================================================
// EXPERIENCE CATEGORY COLORS
// ==========================================================

const CATEGORY_COLORS = {
  Education: '#9255ff',
  Internship: '#ff451a',
  'Project Experience': '#35e88a',
  'Academic Project': '#568dff',
  Leadership: '#f5c451',
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

export default function Experience() {
  const root = useRef(null);

  useReveal(root);

  // ========================================================
  // TIMELINE ANIMATIONS
  // ========================================================

  useEffect(() => {
    if (!root.current) return;

    if (reduceMotion()) {
      root.current
        .querySelectorAll('.tl__item')
        .forEach((element) => {
          element.classList.add('is-on');
        });

      return;
    }

    const ctx = gsap.context(() => {

      // Timeline progress

      gsap.fromTo(
        '.tl__fill',
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          ease: 'none',

          scrollTrigger: {
            trigger: '.tl',
            start: 'top 65%',
            end: 'bottom 65%',
            scrub: true,
          },
        }
      );

      // Statistics animation

      gsap.from('.exp__stat', {
        y: 35,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: '.exp__stats',
          start: 'top 88%',
          once: true,
        },
      });

      // Timeline cards animation

      gsap.utils
        .toArray('.tl__item')
        .forEach((element, index) => {

          gsap.from(
            element.querySelector('.tl__body'),
            {
              opacity: 0,
              x: index % 2 ? 45 : -45,
              duration: 0.85,
              ease: 'expo.out',

              scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                once: true,

                onEnter: () => {
                  element.classList.add('is-on');
                },
              },
            }
          );

        });

    }, root);

    return () => ctx.revert();
  }, []);

  // ========================================================
  // RENDER
  // ========================================================

  return (
    <section
      id="experience"
      className="sec exp"
      ref={root}
    >

      {/* SECTION LABEL */}

      <div className="sec__label mono" data-fade>

        <span>
          (06) Education & Experience
        </span>

        <span>
          PROFESSIONAL DEVELOPMENT / 2022 — 2026
        </span>

      </div>

      <i className="sec__line" data-line />

      {/* MAIN TITLE */}

      <h2 className="display h-lg glitch">
        <Words text="THE JOURNEY." />
      </h2>

      <div className="exp__intro" data-fade>

        <span className="mono orange">
          LEARNING. BUILDING. EVOLVING.
        </span>

        <p>
          From computer science fundamentals to practical
          software development, technical internships,
          full-stack applications and real-world client
          projects — a journey focused on continuous
          learning and professional growth.
        </p>

      </div>

      {/* CAREER STATISTICS */}

      <div className="exp__stats">

        {STATS.map((stat, index) => (

          <article
            className="exp__stat"
            key={stat.label}
          >

            <span className="exp__stat-index mono">
              / {String(index + 1).padStart(2, '0')}
            </span>

            <div className="exp__stat-value">

              <strong className="display">
                {stat.value}
              </strong>

              {stat.unit && (
                <span className="mono">
                  {stat.unit}
                </span>
              )}

            </div>

            <p>{stat.label}</p>

          </article>

        ))}

      </div>

      {/* TIMELINE HEADER */}

      <div className="exp__timeline-head" data-fade>

        <span className="mono orange">
          CAREER TIMELINE
        </span>

        <span className="mono">
          EDUCATION × EXPERIENCE × DEVELOPMENT
        </span>

      </div>

      {/* PROFESSIONAL TIMELINE */}

      <ol className="tl">

        <li
          className="tl__rail"
          aria-hidden="true"
        >
          <i className="tl__fill" />
        </li>

        {TIMELINE.map((item, index) => {

          const color =
            CATEGORY_COLORS[item.type] || '#ff451a';

          return (
            <li
              className="tl__item"
              key={`${item.org}-${item.title}`}
              style={{
                '--timeline-accent': color,
              }}
            >

              <span
                className="tl__dot"
                aria-hidden="true"
              />

              <article className="tl__body">

                {/* CATEGORY */}

                <div className="tl__header">

                  <span className="mono tl__type">

                    {String(index + 1).padStart(2, '0')}

                    {' / '}

                    {item.type}

                  </span>

                  {item.period && (
                    <span className="tl__badge mono">
                      {item.period}
                    </span>
                  )}

                </div>

                {/* POSITION / QUALIFICATION */}

                <h3 className="display">
                  {item.title}
                </h3>

                {/* ORGANIZATION */}

                <p className="tl__org">
                  {item.org}
                </p>

                {/* DESCRIPTION */}

                <p className="tl__text">
                  {item.text}
                </p>

                {/* CATEGORY FOOTER */}

                <div className="tl__footer mono">

                  <span>
                    <i />
                    {item.type === 'Education'
                      ? 'ACADEMIC BACKGROUND'
                      : item.type === 'Internship'
                      ? 'PRACTICAL EXPERIENCE'
                      : item.type === 'Leadership'
                      ? 'TEAMWORK & LEADERSHIP'
                      : 'PROJECT EXPERIENCE'}
                  </span>

                </div>

              </article>

            </li>
          );
        })}

      </ol>

      {/* FINAL CAREER STATUS */}

      <div className="exp__end" data-fade>

        <span className="mono">
          NEXT CHAPTER / PROFESSIONAL CAREER
        </span>

        <h3 className="display">
          READY TO BUILD.
        </h3>

        <p>
          Open to Frontend Developer, React.js Developer
          and entry-level Full-Stack Developer opportunities.
        </p>

        <span className="avail mono">
          <i aria-hidden="true" />
          AVAILABLE FOR WORK
        </span>

      </div>

    </section>
  );
}