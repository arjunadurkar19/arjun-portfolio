import { useEffect, useRef, useState } from 'react';
import { gsap, reduceMotion, useReveal, scrollToId } from '../hooks';
import { CONTACT, IMAGES } from '../data';
import { Words } from './UI';

const LINKS = [
  { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: 'LinkedIn', value: 'linkedin.com/in/…', href: CONTACT.linkedin },
  { label: 'GitHub', value: 'github.com/…', href: CONTACT.github },
  { label: 'Instagram', value: 'instagram.com/…', href: CONTACT.instagram },
];

export default function Contact() {
  const root = useRef();
  const [copied, setCopied] = useState(false);
  useReveal(root);

  // Animated footer typography: letters rise in
  useEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('.foot__big .ch', {
        yPercent: 105,
        stagger: 0.05,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.foot__big', start: 'top 92%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      const t = document.createElement('textarea');
      t.value = CONTACT.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const big = (word) =>
    [...word].map((c, i) => (
      <span className="ch-wrap" key={i}>
        <span className="ch">{c}</span>
      </span>
    ));

  return (
    <section id="contact" className="contact" ref={root}>
      <div className="sec">
        <div className="sec__label mono" data-fade>
          <span>(07) Contact</span>
          <span className="avail"><i aria-hidden="true" /> AVAILABLE FOR WORK</span>
        </div>
        <i className="sec__line" data-line />

        <h2 className="display h-xl glitch">
          <Words text="LET’S MAKE|SOMETHING MOVE." />
        </h2>

        <div className="contact__grid">
          <ul className="contact__links" data-fade>
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="mono">{l.label}</span>
                  <em>{l.value}</em>
                  <b aria-hidden="true">↗</b>
                </a>
              </li>
            ))}
          </ul>

          <div className="contact__actions" data-fade>
            <a className="btn btn--solid" href={IMAGES.resume} download="Arjun-Adurkar-Resume.pdf" data-magnetic>
              DOWNLOAD RESUME ↓
            </a>
            <button className="btn" onClick={copy} data-magnetic>
              {copied ? 'COPIED ✓' : 'COPY EMAIL ⧉'}
            </button>
            <span className="mono sr-live" role="status" aria-live="polite">
              {copied ? 'Email copied to clipboard' : ''}
            </span>
          </div>
        </div>
      </div>

      <footer className="foot">
        <div className="foot__big display" aria-hidden="true">
          <span>{big('ARJUN')}</span>
          <span>{big('ADURKAR')}</span>
        </div>
        <div className="foot__row mono">
          <span>© {new Date().getFullYear()} ARJUN ADURKAR</span>
          <span>KOLHAPUR, INDIA</span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('top');
            }}
          >
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
