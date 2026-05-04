import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const coverageAreas = [
  'ASUNCIÓN Y ÁREA METROPOLITANA',
  'RUTA 1 — RUTA 2 — RUTA 7',
  'CIUDADES INTERMEDIAS',
];

export function CoverageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Left column entrance
      gsap.fromTo(
        '.coverage-content > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Map entrance
      if (mapRef.current) {
        gsap.fromTo(
          mapRef.current,
          { scale: 0.95, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cobertura"
      className="w-full bg-dark py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="lg:col-span-2 coverage-content">
            <SectionHeader
              label="COBERTURA"
              headline="TODO EL PARAGUAY, A CUALQUIER HORA"
              dark={true}
            />
            <p className="text-lg font-normal text-medium-gray leading-relaxed mb-8">
              Operamos en Asunción, Gran Asunción y rutas nacionales principales.
              Nuestra flota de unidades móviles garantiza tiempos de respuesta
              mínimos y atención de calidad sin importar dónde te encuentres.
            </p>

            <div className="flex flex-col gap-0">
              {coverageAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-3 py-4 border-b border-white/10"
                >
                  <div className="w-2 h-2 rounded-full bg-amber shrink-0" />
                  <span className="text-base font-semibold uppercase tracking-wide text-white">
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Map */}
          <div className="lg:col-span-3" ref={mapRef}>
            <div
              className="relative rounded-lg overflow-hidden border border-white/10"
              style={{ background: '#1A1A1A', aspectRatio: '4/3' }}
            >
              {/* Decorative Map SVG */}
              <svg
                viewBox="0 0 400 300"
                className="w-full h-full"
                style={{ opacity: 0.6 }}
              >
                {/* Simplified Paraguay outline */}
                <path
                  d="M120 40 L160 35 L200 45 L240 55 L280 70 L300 100 L310 140 L305 180 L290 220 L260 250 L220 265 L180 260 L140 240 L110 210 L95 170 L90 130 L95 90 L105 60 Z"
                  fill="#262626"
                  stroke="#444"
                  strokeWidth="1.5"
                />
                {/* Major routes */}
                <line x1="200" y1="45" x2="200" y2="265" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="120" y1="140" x2="280" y2="140" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="160" y1="70" x2="260" y2="220" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
              </svg>

              {/* Pulsing dots */}
              {/* Asunción - central */}
              <div
                className="absolute"
                style={{ left: '48%', top: '42%' }}
              >
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-amber" />
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-amber animate-pulse-dot" />
                </div>
                <span className="absolute left-5 top-0 text-xs font-semibold text-white whitespace-nowrap">Asunción</span>
              </div>

              {/* North dot */}
              <div
                className="absolute"
                style={{ left: '52%', top: '22%' }}
              >
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-amber" />
                  <div className="absolute inset-0 w-2 h-2 rounded-full bg-amber animate-pulse-dot-delay-1" />
                </div>
              </div>

              {/* South dot */}
              <div
                className="absolute"
                style={{ left: '42%', top: '72%' }}
              >
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-amber" />
                  <div className="absolute inset-0 w-2 h-2 rounded-full bg-amber animate-pulse-dot-delay-2" />
                </div>
              </div>

              {/* Route labels */}
              <span className="absolute text-[10px] font-semibold text-medium-gray uppercase" style={{ left: '52%', top: '30%' }}>Ruta 1</span>
              <span className="absolute text-[10px] font-semibold text-medium-gray uppercase" style={{ left: '55%', top: '48%' }}>Ruta 2</span>
              <span className="absolute text-[10px] font-semibold text-medium-gray uppercase" style={{ left: '30%', top: '48%' }}>Ruta 7</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
