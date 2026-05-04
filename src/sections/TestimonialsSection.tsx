import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/SectionHeader';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    stars: 5,
    quote:
      'Me quedé sin nafta a las 3 de la mañana en la ruta. En 25 minutos estaban ahí. Un servicio increíble, muy profesional y rápido.',
    name: 'CARLOS M.',
    role: 'Conductor de flota',
  },
  {
    stars: 5,
    quote:
      'Los llamé por una pinchadura y no solo me cambiaron la rueda sino que revisaron todas las cubiertas. Esa atención al detalle no se ve todos los días.',
    name: 'LAURA G.',
    role: 'Cliente particular',
  },
  {
    stars: 5,
    quote:
      'Nuestra empresa tiene contratado el servicio hace 3 años. Cumplen siempre con los tiempos y la atención es impecable. Totalmente recomendable.',
    name: 'ROBERTO S.',
    role: 'Gerente de logística',
  },
  {
    stars: 5,
    quote:
      'Se me cerró el auto con las llaves adentro. En 20 minutos ya estaba adentro y sin un rasguño. Muy agradecido con el equipo.',
    name: 'ANDREA P.',
    role: 'Cliente particular',
  },
  {
    stars: 5,
    quote:
      'Trabajamos con ellos para todos nuestros vehículos de reparto. Precios justos, atención inmediata y técnicos que saben lo que hacen.',
    name: 'MARTÍN L.',
    role: 'Dueño de distribuidora',
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = carouselRef.current?.querySelectorAll('.testimonial-card');
      if (!cards) return;

      gsap.fromTo(
        cards,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.querySelector('.testimonial-card')?.clientWidth || 340;
    const gap = 24;
    const scrollAmount = direction === 'left' ? -(cardWidth + gap) : cardWidth + gap;
    carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="w-full bg-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader
          label="TESTIMONIOS"
          headline="LO QUE DICEN NUESTROS CLIENTES"
          align="center"
          dark={true}
        />

        <div className="relative mt-12">
          {/* Carousel */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="testimonial-card shrink-0 bg-[#1A1A1A] rounded-lg p-8 md:p-10 border border-white/10 scroll-snap-align-start"
                style={{ flex: '0 0 calc(100% - 0px)', maxWidth: '380px' }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="text-amber"
                      fill="#FFAA00"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg font-normal italic text-white leading-relaxed mb-6">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div>
                  <p className="text-base font-semibold uppercase text-white">
                    {t.name}
                  </p>
                  <p className="text-sm font-normal text-medium-gray">
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-amber hover:text-amber transition-colors duration-300 bg-dark/80 backdrop-blur-sm z-10"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-amber hover:text-amber transition-colors duration-300 bg-dark/80 backdrop-blur-sm z-10"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
