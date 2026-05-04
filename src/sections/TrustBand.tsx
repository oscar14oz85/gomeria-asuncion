import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 15, suffix: '+', label: 'AÑOS DE EXPERIENCIA' },
  { value: 24, suffix: '/7', label: 'ATENCIÓN PERMANENTE' },
  { value: 30, suffix: ' MIN', label: 'TIEMPO PROMEDIO' },
];

export function TrustBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Animate numbers counting up
      numbersRef.current.forEach((el, i) => {
        if (!el) return;
        const target = stats[i].value;

        gsap.fromTo(
          el,
          { innerText: '0' },
          {
            innerText: target,
            duration: 1.5,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Stagger fade in for stat items
      gsap.fromTo(
        '.stat-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-dark py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10 flex flex-wrap justify-center gap-10 md:gap-16">
        {stats.map((stat, i) => (
          <div key={stat.label} className="stat-item text-center">
            <div className="text-4xl font-extrabold text-amber mb-2">
              <span ref={(el) => { numbersRef.current[i] = el; }}>0</span>
              <span>{stat.suffix}</span>
            </div>
            <div className="text-sm font-semibold uppercase tracking-wider text-medium-gray">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
