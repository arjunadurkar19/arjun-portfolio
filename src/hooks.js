import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export { gsap, ScrollTrigger };
export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () => window.matchMedia('(pointer: coarse)').matches;

// Smooth scroll to a section by id
export const scrollToId = (id) =>
  gsap.to(window, {
    duration: reduceMotion() ? 0 : 1.3,
    scrollTo: { y: `#${id}`, autoKill: true },
    ease: 'power3.inOut',
  });

// Scroll-triggered text mask reveals, fades and line draws inside a section
export function useReveal(ref) {
  useEffect(() => {
    if (reduceMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.mask__in').forEach((el) => {
        const idx = [...el.parentElement.parentElement.children].indexOf(el.parentElement);
        gsap.from(el, {
          yPercent: 115,
          duration: 1.1,
          delay: Math.min(idx, 8) * 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: el.parentElement, start: 'top 92%', once: true },
        });
      });
      gsap.utils.toArray('[data-fade]').forEach((el) =>
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      );
      gsap.utils.toArray('[data-line]').forEach((el) =>
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.4,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        })
      );
    }, ref);
    return () => ctx.revert();
  }, [ref]);
}
