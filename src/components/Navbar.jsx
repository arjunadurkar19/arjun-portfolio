import { useEffect, useRef, useState } from 'react';
import { gsap, scrollToId, reduceMotion } from '../hooks';
import { NAV, CONTACT, IMAGES } from '../data';

export default function Navbar({ ready }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const overlay = useRef(null);
  const btn = useRef(null);
  const first = useRef(true);
  const navigationTimer = useRef(null);

  // ========================================================
  // SCROLL DETECTION
  // ========================================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // ========================================================
  // MENU ANIMATION
  // ========================================================

  useEffect(() => {
    document.documentElement.classList.toggle(
      'menu-open',
      open
    );

    const el = overlay.current;

    if (!el) return;

    if (first.current) {
      first.current = false;

      if (!open) return;
    }

    let focusTimer;

    const ctx = gsap.context(() => {
      if (reduceMotion()) {
        gsap.set(el, {
          visibility: open ? 'visible' : 'hidden',
          clipPath: open
            ? 'inset(0 0 0% 0)'
            : 'inset(0 0 100% 0)',
        });

        if (open) {
          el.querySelector('a')?.focus();
        }

        return;
      }

      if (open) {
        gsap.set(el, {
          visibility: 'visible',
        });

        gsap.fromTo(
          el,
          {
            clipPath: 'inset(0 0 100% 0)',
          },
          {
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.65,
            ease: 'expo.inOut',
          }
        );

        gsap.fromTo(
          el.querySelectorAll('.menu__in'),
          {
            yPercent: 110,
          },
          {
            yPercent: 0,
            stagger: 0.05,
            duration: 0.7,
            ease: 'expo.out',
            delay: 0.2,
          }
        );

        focusTimer = setTimeout(() => {
          el.querySelector('a')?.focus();
        }, 400);
      } else {
        gsap.to(el, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.5,
          ease: 'expo.inOut',

          onComplete: () => {
            gsap.set(el, {
              visibility: 'hidden',
            });
          },
        });

        btn.current?.focus({
          preventScroll: true,
        });
      }
    }, el);

    return () => {
      clearTimeout(focusTimer);
      ctx.revert();

      document.documentElement.classList.remove(
        'menu-open'
      );
    };
  }, [open]);

  // ========================================================
  // KEYBOARD ACCESSIBILITY
  // ========================================================

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }

      if (event.key === 'Tab' && open) {
        const links = overlay.current?.querySelectorAll(
          'a[tabindex="0"]'
        );

        if (!links?.length) return;

        const firstLink = links[0];
        const lastLink = links[links.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === firstLink
        ) {
          event.preventDefault();
          btn.current?.focus();
        } else if (
          event.shiftKey &&
          document.activeElement === btn.current
        ) {
          event.preventDefault();
          lastLink.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastLink
        ) {
          event.preventDefault();
          btn.current?.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === btn.current
        ) {
          event.preventDefault();
          firstLink.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyboard);

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyboard
      );
    };
  }, [open]);

  useEffect(() => {
    return () => {
      clearTimeout(navigationTimer.current);
    };
  }, []);

  // ========================================================
  // SECTION NAVIGATION
  // ========================================================

  const go = (event, id) => {
    event.preventDefault();

    clearTimeout(navigationTimer.current);

    if (!open) {
      scrollToId(id);
      return;
    }

    setOpen(false);

    navigationTimer.current = setTimeout(
      () => scrollToId(id),
      reduceMotion() ? 0 : 550
    );
  };

  // ========================================================
  // RENDER
  // ========================================================

  return (
    <>
      <header
        className={`
          nav
          ${ready ? 'is-in' : ''}
          ${scrolled ? 'nav--scrolled' : ''}
          ${open ? 'nav--open' : ''}
        `}
      >
        {/* BRAND */}

        <a
          href="#top"
          className="nav__brand mono"
          onClick={(event) => go(event, 'top')}
          tabIndex={open ? -1 : 0}
        >
          <span className="nav__logo">[A]</span>

          <span className="nav__identity">
            <strong>ARJUN ADURKAR</strong>
            <small>FRONTEND DEVELOPER</small>
          </span>
        </a>

        {/* RIGHT SIDE */}

        <div className="nav__actions">

          <span className="nav__availability mono">
            <i />
            OPEN TO WORK
          </span>

          <a
            href={IMAGES.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="nav__resume mono"
            tabIndex={open ? -1 : 0}
          >
            RESUME ↗
          </a>

          <button
            ref={btn}
            className={`burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            data-magnetic
          >
            <span />
            <span />
          </button>

        </div>
      </header>

      {/* FULL SCREEN MENU */}

      <nav
        id="menu"
        className="menu"
        ref={overlay}
        aria-hidden={!open}
        aria-label="Main navigation"
      >

        <div className="menu__intro mono">
          PORTFOLIO / 2026 — NAVIGATION
        </div>

        <ul>

          <li>
            <a
              href="#top"
              onClick={(event) => go(event, 'top')}
              tabIndex={open ? 0 : -1}
            >
              <small className="mono">00</small>

              <span className="mask">
                <span className="menu__in display">
                  Home
                </span>
              </span>
            </a>
          </li>

          {NAV.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(event) => go(event, item.id)}
                tabIndex={open ? 0 : -1}
              >
                <small className="mono">
                  {String(index + 1).padStart(2, '0')}
                </small>

                <span className="mask">
                  <span className="menu__in display">
                    {item.label}
                  </span>
                </span>
              </a>
            </li>
          ))}

        </ul>

        {/* MENU FOOTER */}

        <div className="menu__foot mono">

          <a
            href={`mailto:${CONTACT.email}`}
            tabIndex={open ? 0 : -1}
          >
            {CONTACT.email}
          </a>

          <div className="menu__socials">

            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              GITHUB ↗
            </a>

            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              LINKEDIN ↗
            </a>

            <a
              href={IMAGES.resume}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              RESUME ↗
            </a>

          </div>

          <span>KOLHAPUR, INDIA</span>

        </div>
      </nav>
    </>
  );
}