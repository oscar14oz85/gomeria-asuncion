import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ContactCTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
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
      id="contacto"
      className="w-full bg-black py-24 md:py-32"
    >
      <div className="max-w-4xl mx-auto px-5 md:px-10 text-center cta-content">
        <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white">
          ¿NECESITÁS AYUDA EN LA RUTA?
        </h2>

        <p className="text-lg md:text-xl font-normal text-medium-gray mt-4 mx-auto leading-relaxed" style={{ maxWidth: '560px' }}>
          Estamos disponibles las 24 horas. Una llamada y salimos a tu encuentro.
        </p>

        <div className="mt-10">
          <a
            href="tel:+595981123456"
            className="text-3xl md:text-4xl font-extrabold text-amber tracking-tight hover:underline"
          >
            021 234 567
          </a>
        </div>

        <div className="mt-2">
          <a
            href="https://wa.me/595981123456"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl md:text-2xl font-semibold text-white hover:text-amber transition-colors duration-300"
          >
            +595 981 123 456
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-10">
          <a
            href="tel:+595981123456"
            className="inline-flex items-center gap-2 bg-amber text-black rounded-pill px-6 md:px-8 py-3.5 md:py-4 text-sm md:text-base font-semibold uppercase hover:bg-amber-hover transition-colors duration-300 active:scale-[0.97]"
          >
            <Phone size={18} />
            Llamar Ahora
          </a>
          <a
            href="https://wa.me/595981123456"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-transparent border border-white/40 text-white rounded-pill px-6 md:px-8 py-3.5 md:py-4 text-sm md:text-base font-semibold uppercase hover:border-amber hover:text-amber transition-colors duration-300 active:scale-[0.97]"
          >
            <MessageCircle size={18} />
            Escribir por WhatsApp
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-amber" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-amber animate-pulse-dot" />
          </div>
          <span className="text-sm font-semibold uppercase tracking-widest text-medium-gray">
            RESPUESTA PROMEDIO: 25 MINUTOS
          </span>
        </div>
      </div>
    </section>
  );
}
