import { useEffect, useRef } from 'react';
import { gsap, isTouch } from '../hooks';

// Custom cursor + magnetic buttons ([data-magnetic]) — desktop pointers only.
export default function Cursor() {
  const dot = useRef();
  const ring = useRef();

  useEffect(() => {
    if (isTouch()) return;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.1 });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.1 });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' });

    let mag = null;
    let center = { x: 0, y: 0 };

    const move = (e) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      ring.current.style.opacity = 1;
      dot.current.style.opacity = 1;

      const target = e.target.closest?.('a,button,[data-cursor]');
      const label = target?.dataset?.cursor || '';
      ring.current.classList.toggle('is-hover', !!target && !label);
      ring.current.classList.toggle('is-label', !!label);
      ring.current.dataset.label = label;

      const m = e.target.closest?.('[data-magnetic]');
      if (m !== mag) {
        if (mag) gsap.to(mag, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' });
        mag = m;
        if (m) {
          const r = m.getBoundingClientRect();
          center = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }
      }
      if (m) {
        gsap.to(m, {
          x: (e.clientX - center.x) * 0.3,
          y: (e.clientY - center.y) * 0.3,
          duration: 0.4,
          ease: 'power3.out',
        });
      }
    };
    const leave = () => {
      ring.current.style.opacity = 0;
      dot.current.style.opacity = 0;
    };

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      root.classList.remove('has-cursor');
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor cursor-dot" aria-hidden="true" />
    </>
  );
}
