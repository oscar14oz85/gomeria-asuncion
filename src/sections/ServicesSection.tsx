import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/SectionHeader';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { name: 'GOMERÍA MÓVIL', image: '/images/service-gomeria.jpg' },
  { name: 'AUXILIO MECÁNICO', image: '/images/service-mecanico.jpg' },
  { name: 'REMOLQUE', image: '/images/service-remolque.jpg' },
  { name: 'BATERÍA', image: '/images/service-bateria.jpg' },
  { name: 'CERRAJERÍA', image: '/images/service-cerrajeria.jpg' },
  { name: 'COMBUSTIBLE', image: '/images/service-combustible.jpg' },
  { name: 'CUBIERTAS', image: '/images/service-cubiertas.jpg' },
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.service-card');
      if (!cards) return;

      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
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
    <section
      ref={sectionRef}
      id="servicios"
      className="w-full bg-gray py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader
          label="NUESTROS SERVICIOS"
          headline="SOLUCIONES INTEGRALES PARA TU VEHÍCULO"
          subtitle="Desde gomería móvil hasta auxilio mecánico completo. Estamos donde nos necesites."
          align="left"
          dark={false}
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-12"
        >
          {/* First card spans 2 rows on large screens */}
          <div
            className="service-card group relative overflow-hidden rounded-lg cursor-pointer lg:row-span-2"
            style={{ minHeight: '320px' }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500"
              style={{
                backgroundImage: `url(${services[0].image})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            {/* Amber overlay on hover */}
            <div className="absolute inset-0 bg-amber/80 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {/* CTA overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                Ver más <ArrowRight size={16} />
              </span>
            </div>
            {/* Title */}
            <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
              <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                {services[0].name}
              </h3>
            </div>
          </div>

          {/* Remaining cards */}
          {services.slice(1).map((service) => (
            <div
              key={service.name}
              className="service-card group relative overflow-hidden rounded-lg cursor-pointer"
              style={{ minHeight: '250px' }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500 group-hover:bg-[50%_45%] group-hover:scale-[1.03]"
                style={{
                  backgroundImage: `url(${service.image})`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              {/* Amber overlay on hover */}
              <div className="absolute inset-0 bg-amber/80 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* CTA overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                  Ver más <ArrowRight size={16} />
                </span>
              </div>
              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <h3 className="text-lg font-bold uppercase tracking-tight text-white">
                  {service.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
