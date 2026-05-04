import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/SectionHeader';
import { Clock, MapPin, Wrench, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Clock,
    title: 'ATENCIÓN 24/7',
    description:
      'No importa la hora ni el día. Nuestro centro de coordinación está operativo todo el año, incluso feriados. Una llamada y salimos enseguida.',
  },
  {
    icon: MapPin,
    title: 'COBERTURA NACIONAL',
    description:
      'Desde Asunción hasta las rutas más remotas. Nuestras unidades móviles llegan donde nos necesites, con el equipo completo para resolver.',
  },
  {
    icon: Wrench,
    title: 'TÉCNICOS ESPECIALIZADOS',
    description:
      'Equipo capacitado y en constante actualización. Mecánicos certificados con años de experiencia en asistencia vial de emergencia.',
  },
  {
    icon: Shield,
    title: 'TRANSPARENCIA TOTAL',
    description:
      'Precios claros antes de salir. Sin costos ocultos, sin sorpresas. Sabés exactamente cuánto vas a pagar por el servicio.',
  },
];

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.feature-card');
      if (!cards) return;

      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-gray py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-5 md:px-10">
        <SectionHeader
          label="¿POR QUÉ ELEGIRNOS?"
          headline="EXPERIENCIA QUE SE SIENTE EN CADA SERVICIO"
          align="center"
          dark={false}
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="feature-card bg-white rounded-lg p-10 md:p-12 border border-light-gray hover:-translate-y-1 hover:shadow-card transition-all duration-400"
              >
                <Icon size={32} className="text-amber mb-4" />
                <h3 className="text-xl font-bold uppercase tracking-tight text-black mb-3">
                  {feature.title}
                </h3>
                <p className="text-base font-normal text-medium-gray leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
