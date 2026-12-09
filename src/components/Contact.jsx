import { useEffect, useRef, useState } from 'react';
import {
  gsap,
  reduceMotion,
  useReveal,
  scrollToId,
} from '../hooks';

import { CONTACT, IMAGES } from '../data';
import { Words } from './UI';

// ============================================================
// PROFESSIONAL CONTACT LINKS
// ============================================================

const LINKS = [
  {
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    label: 'Phone',
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone?.replace(/[^\d+]/g, '')}`,
  },
  {
    label: 'LinkedIn',
    value: CONTACT.linkedin?.replace(/^https?:\/\/(www\.)?/, ''),
    href: CONTACT.linkedin,
  },
  {
    label: 'GitHub',
    value: CONTACT.github?.replace(/^https?:\/\/(www\.)?/, ''),
    href: CONTACT.github,
  },
].filter((link) => link.value && link.href);

// ============================================================
// CONTACT COMPONENT
// ============================================================

export default function Contact() {
  const root = useRef(null);
  const copyTimer = useRef(null);

  const [copyStatus, setCopyStatus] = useState('idle');

  useReveal(root);

  // ==========================================================
  // FOOTER ANIMATION
  // ==========================================================

  useEffect(() => {
    if (reduceMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.foot__big .ch', {
        yPercent: 105,
        stagger: 0.04,
        duration: 1,
        ease: 'expo.out',

        scrollTrigger: {
          trigger: '.foot__big',
          start: 'top 92%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  // ==========================================================
  // TIMER CLEANUP
  // ==========================================================

  useEffect(() => {
    return () => clearTimeout(copyTimer.current);
  }, []);

  // ==========================================================
  // COPY EMAIL
  // ==========================================================

  const copy = async () => {
    clearTimeout(copyTimer.current);

    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopyStatus('success');
    } catch {
      const textarea = document.createElement('textarea');

      textarea.value = CONTACT.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';

      document.body.appendChild(textarea);

      textarea.select();

      try {
        const success = document.execCommand('copy');

        setCopyStatus(success ? 'success' : 'error');
      } catch {
        setCopyStatus('error');
      } finally {
        textarea.remove();
      }
    }

    copyTimer.current = setTimeout(() => {
      setCopyStatus('idle');
    }, 2500);
  };

  // ==========================================================
  // FOOTER TYPOGRAPHY
  // ==========================================================

  const big = (word) =>
    [...word].map((character, index) => (
      <span className="ch-wrap" key={index}>
        <span className="ch">{character}</span>
      </span>
    ));

  // ==========================================================
  // BACK TO TOP
  // ==========================================================

  const backToTop = (event) => {
    event.preventDefault();
    scrollToId('top');
  };

  return (
    <section id="contact" className="contact" ref={root}>

      {/* CONTACT SECTION */}

      <div className="sec">

        <div className="sec__label mono" data-fade>

          <span>(07) Contact & Opportunities</span>

          <span className="avail">
            <i aria-hidden="true" />
            OPEN TO WORK
          </span>

        </div>

        <i className="sec__line" data-line />

        {/* MAIN HEADING */}

        <h2 className="display h-xl glitch">
          <Words text="LET'S BUILD|SOMETHING." />
        </h2>

        {/* PROFESSIONAL DESCRIPTION */}

        <p
          data-fade
          style={{
            maxWidth: '750px',
            marginTop: '32px',
            color: '#b8b8b8',
            fontSize: 'clamp(1rem, 1.5vw, 1.3rem)',
            lineHeight: '1.8',
          }}
        >
          I'm currently open to Frontend Developer,
          React.js Developer and entry-level Full-Stack
          Developer opportunities. I'm interested in
          building modern web applications, solving
          real-world problems and contributing to
          collaborative development teams.
        </p>

        {/* CONTACT GRID */}

        <div className="contact__grid">

          <ul className="contact__links" data-fade>

            {LINKS.map((link) => {
              const external = /^https?:\/\//i.test(link.href);

              return (
                <li key={link.label}>

                  <a
                    href={link.href}
                    {...(
                      external
                        ? {
                            target: '_blank',
                            rel: 'noopener noreferrer',
                          }
                        : {}
                    )}
                  >

                    <span className="mono">
                      {link.label}
                    </span>

                    <em>{link.value}</em>

                    <b aria-hidden="true">↗</b>

                  </a>

                </li>
              );
            })}

          </ul>

          {/* CONTACT ACTIONS */}

          <div className="contact__actions" data-fade>

            <span className="mono orange">
              CAREER OPPORTUNITIES
            </span>

            <a
              className="btn btn--solid"
              href={IMAGES.resume}
              download="Arjun-Adurkar-Resume.pdf"
              data-magnetic
            >
              DOWNLOAD RESUME
              <span aria-hidden="true">↓</span>
            </a>

            <a
              className="btn"
              href={`mailto:${CONTACT.email}`}
              data-magnetic
            >
              SEND AN EMAIL
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              className="btn"
              onClick={copy}
              data-magnetic
            >
              {copyStatus === 'success'
                ? 'EMAIL COPIED ✓'
                : copyStatus === 'error'
                ? 'COPY FAILED — RETRY'
                : 'COPY EMAIL ⧉'}
            </button>

            <span
              className="mono sr-live"
              role="status"
              aria-live="polite"
            >
              {copyStatus === 'success'
                ? 'Email copied to clipboard.'
                : copyStatus === 'error'
                ? 'Unable to copy email.'
                : ''}
            </span>

            <span
              className="mono"
              style={{
                color: '#858585',
                lineHeight: '1.8',
              }}
            >
              AVAILABLE FOR FULL-TIME OPPORTUNITIES
              <br />
              PUNE · KOLHAPUR · REMOTE
            </span>

          </div>

        </div>

      </div>

      {/* ======================================================
          PROFESSIONAL FOOTER
      ====================================================== */}

      <footer className="foot">

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            paddingBottom: '24px',
          }}
        >

          <span className="mono orange">
            FRONTEND DEVELOPER / REACT.JS
          </span>

          <span
            className="mono"
            style={{ color: '#858585' }}
          >
            DESIGN. DEVELOP. DEPLOY.
          </span>

        </div>

        {/* ANIMATED NAME */}

        <div
          className="foot__big display"
          aria-hidden="true"
        >

          <span>{big('ARJUN')}</span>

          <span>{big('ADURKAR')}</span>

        </div>

        {/* FOOTER INFORMATION */}

        <div className="foot__row mono">

          <span>
            © {new Date().getFullYear()} ARJUN ADURKAR
          </span>

          <span>
            BUILT WITH REACT.JS & GSAP
          </span>

          <span>
            KOLHAPUR, INDIA
          </span>

          <a href="#top" onClick={backToTop}>
            BACK TO TOP ↑
          </a>

        </div>

      </footer>

    </section>
  );
}