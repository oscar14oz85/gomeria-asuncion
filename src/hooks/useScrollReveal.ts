import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  y?: number;
  x?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  ease?: string;
  scale?: number;
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!ref.current) return;

    const {
      y = 40,
      x = 0,
      duration = 0.6,
      delay = 0,
      stagger = 0.1,
      start = 'top 80%',
      ease = 'power3.out',
      scale,
    } = options;

    const children = ref.current.children;
    const targets = children.length > 0 ? Array.from(children) : ref.current;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      y,
      x,
    };

    if (scale !== undefined) {
      fromVars.scale = scale;
    }

    const toVars: gsap.TweenVars = {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      delay,
      stagger: children.length > 1 ? stagger : 0,
      ease,
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: 'play none none none',
      },
    };

    if (scale !== undefined) {
      toVars.scale = 1;
    }

    gsap.fromTo(targets, fromVars, toVars);

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === ref.current) {
          st.kill();
        }
      });
    };
  }, []);

  return ref;
}
