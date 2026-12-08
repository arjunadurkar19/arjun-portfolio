import { useEffect, useRef } from 'react';
import { gsap, reduceMotion } from '../hooks';

// Full-screen percentage preloader + curtain-lift opening transition.
export default function Preloader({ onReveal, onDone }) {
  const root = useRef();
  const num = useRef();
  const bar = useRef();

  useEffect(() => {
    let dead = false;
    const fast = reduceMotion();
    const fonts = Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
    const state = { v: 0 };

    const finish = () => {
      if (dead) return;
      onReveal(); // tells the hero to start its intro
      gsap
        .timeline({ onComplete: onDone })
        .to('.pre__fade', { opacity: 0, duration: 0.3 }, 0)
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: fast ? 0.2 : 1.1, ease: 'expo.inOut' }, 0.2);
    };

    const ctx = gsap.context(() => {
      gsap.from('.pre__in', { yPercent: 110, stagger: 0.08, duration: 0.9, ease: 'expo.out' });
      gsap.to(state, {
        v: 100,
        duration: fast ? 0.3 : 2.4,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (!num.current || !bar.current) return; // refs are gone once the preloader unmounts
          num.current.textContent = String(Math.round(state.v)).padStart(3, '0');
          bar.current.style.transform = `scaleX(${state.v / 100})`;
        },
        onComplete: () => fonts.then(finish),
      });
    }, root);

    return () => {
      dead = true;
      ctx.revert();
    };
  }, []);

  return (
    <div className="pre" ref={root} role="status" aria-label="Loading">
      <div className="pre__top pre__fade mono">
        <span className="mask"><span className="pre__in">[A] ARJUN ADURKAR</span></span>
        <span className="mask"><span className="pre__in">LOADING EXPERIENCE</span></span>
      </div>
      <div className="pre__count pre__fade">
        <span ref={num}>000</span>
        <small>%</small>
      </div>
      <div className="pre__bar"><i ref={bar} /></div>
    </div>
  );
}
