import { useEffect, useRef, useState } from 'react';
import { gsap, scrollToId } from '../hooks';
import { NAV, CONTACT } from '../data';

// Fixed header (label + animated hamburger) and full-screen navigation overlay.
export default function Navbar({ ready }) {
  const [open, setOpen] = useState(false);
  const overlay = useRef();
  const btn = useRef();
  const first = useRef(true);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (first.current) {
      first.current = false;
      return;
    }
    const el = overlay.current;
    if (open) {
      gsap.set(el, { visibility: 'visible' });
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' });
      gsap.fromTo('.menu__in', { yPercent: 110 }, { yPercent: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out', delay: 0.35 });
      setTimeout(() => el.querySelector('a')?.focus(), 500);
    } else {
      gsap.to(el, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.7,
        ease: 'expo.inOut',
        onComplete: () => gsap.set(el, { visibility: 'hidden' }),
      });
      btn.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToId(id), 450);
  };

  return (
    <>
      <header className={`nav ${ready ? 'is-in' : ''}`}>
        <a href="#top" className="nav__brand mono" onClick={(e) => go(e, 'top')}>
          [A] ARJUN ADURKAR — HELLO WORLD :)
        </a>
        <button
          ref={btn}
          className={`burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          data-magnetic
        >
          <span />
          <span />
        </button>
      </header>

      <nav id="menu" className="menu" ref={overlay} aria-hidden={!open} aria-label="Main">
        <ul>
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} tabIndex={open ? 0 : -1}>
                <small className="mono">0{i + 1}</small>
                <span className="mask">
                  <span className="menu__in display">{n.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="menu__foot mono">
          <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}>{CONTACT.email}</a>
          <span>KOLHAPUR, INDIA</span>
        </div>
      </nav>
    </>
  );
}
