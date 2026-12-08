import { useEffect, useRef, useState } from 'react';
import { gsap, useReveal } from '../hooks';
import { PROJECTS, isPlaceholder } from '../data';
import { Words } from './UI';

// Link button — greyed out (and not clickable) while it still holds a placeholder URL.
function LinkBtn({ href, label }) {
  if (isPlaceholder(href)) {
    return (
      <span className="btn btn--sm is-placeholder" aria-disabled="true" title="Placeholder — set the real URL in src/data.js">
        {label} <small>(ADD LINK)</small>
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a className="btn btn--sm" href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} data-magnetic>
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Projects() {
  const wrap = useRef();
  const track = useRef();
  const trig = useRef(null);
  const [open, setOpen] = useState(null);
  useReveal(wrap);

  // Desktop: pin the section and scroll the cards horizontally.
  // Mobile / reduced motion: native horizontal swipe with scroll-snap (see CSS).
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        const dist = () => track.current.scrollWidth - window.innerWidth;
        const tween = gsap.to(track.current, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects',
            start: 'top top',
            end: () => '+=' + dist(),
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        trig.current = { st: tween.scrollTrigger, dist };

        gsap.utils.toArray('.proj').forEach((card) => {
          const st = { trigger: card, containerAnimation: tween, start: 'left 92%', toggleActions: 'play none none none' };
          gsap.from(card.querySelector('.proj__img'), { clipPath: 'inset(0 100% 0 0)', duration: 1.3, ease: 'expo.out', scrollTrigger: st });
          gsap.from(card.querySelector('.proj__img img'), { scale: 1.5, duration: 1.6, ease: 'expo.out', scrollTrigger: st });
        });
        gsap.fromTo(
          '.projects__bar i',
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.projects', start: 'top top', end: () => '+=' + dist(), scrub: true } }
        );
        return () => (trig.current = null);
      },
      wrap
    );
    return () => mm.revert();
  }, []);

  // Keep keyboard focus and the pinned scroll position in sync
  const onFocus = (e) => {
    const t = trig.current;
    const card = e.target.closest('.proj');
    if (!t || !card) return;
    const p = Math.min(1, Math.max(0, card.offsetLeft / t.dist()));
    window.scrollTo({ top: t.st.start + p * (t.st.end - t.st.start) });
  };

  return (
    <div id="work" ref={wrap}>
      <section className="projects" aria-label="Featured projects">
        <div className="projects__head">
          <div>
            <span className="mono">(04) Featured Projects</span>
            <h2 className="display h-lg glitch">
              <Words text="SELECTED WORK" />
            </h2>
          </div>
          <span className="mono projects__hint">SCROLL → / SWIPE →</span>
        </div>

        <div className="projects__track" ref={track} onFocus={onFocus}>
          {PROJECTS.map((p) => {
            const isOpen = open === p.num;
            return (
              <article className="proj" key={p.num}>
                <div className="proj__img distort" data-cursor="">
                  <img src={p.image} alt={`${p.name} thumbnail`} loading="lazy" />
                  <span className="proj__num display">{p.num}</span>
                  <div className={`proj__more ${isOpen ? 'is-open' : ''}`} id={`more-${p.num}`} aria-hidden={!isOpen}>
                    <span className="mono">PROJECT DETAILS</span>
                    {p.details.map((d, i) => (
                      <p key={i}>{d}</p>
                    ))}
                    <ul className="mono">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="proj__meta">
                  <span className="mono proj__cat">{p.category}</span>
                  <h3 className="display">{p.name}</h3>
                  <p className="proj__desc">{p.description}</p>
                  <ul className="proj__stack mono">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="proj__actions">
                    <LinkBtn href={p.github} label="GITHUB" />
                    <LinkBtn href={p.live} label="LIVE DEMO" />
                    <button
                      className="btn btn--sm"
                      onClick={() => setOpen(isOpen ? null : p.num)}
                      aria-expanded={isOpen}
                      aria-controls={`more-${p.num}`}
                    >
                      {isOpen ? 'CLOSE −' : 'DETAILS +'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects__bar" aria-hidden="true"><i /></div>
      </section>
    </div>
  );
}
