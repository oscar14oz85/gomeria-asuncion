import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      // Video parallax
      if (videoRef.current) {
        gsap.to(videoRef.current, {
          yPercent: 30,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Darkening overlay
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0.6,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Content fade out on scroll
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: 20,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: '50% top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Headline clip-path reveal
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
          {
            clipPath: 'inset(0% 0 0 0)',
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            delay: 0.3,
          }
        );
      }

      // Subtitle fade in
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.8,
          }
        );
      }

      // CTA buttons fade in
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            delay: 1.1,
          }
        );
      }

      // Scroll indicator dot animation
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          top: '44px',
          duration: 2,
          repeat: -1,
          ease: 'none',
        });
      }

      // Scroll indicator fade out
      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          opacity: 0,
          scrollTrigger: {
            trigger: heroRef.current,
            start: '20% top',
            end: '40% top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/hero-bg-video.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay for text legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.50) 100%)',
        }}
      />

      {/* Darkening Overlay on scroll */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 2, background: '#000', opacity: 0 }}
      />

      {/* Hero Content */}
      <div
        ref={contentRef}
        className="absolute left-5 md:left-10 z-10 flex flex-col gap-6"
        style={{ bottom: '120px', maxWidth: '600px' }}
      >
        <h1
          ref={headlineRef}
          className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-tight text-white"
          style={{ opacity: 0 }}
        >
          Tu tranquilidad en la ruta, las 24 horas del día
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl font-normal leading-relaxed text-white/85"
          style={{ maxWidth: '520px', opacity: 0 }}
        >
          Servicio de auxilio mecánico, gomería móvil y asistencia vial en todo
          el Paraguay. Atendemos emergencias las 24 horas, todos los días del
          año.
        </p>

        <div ref={ctaRef} className="flex flex-wrap gap-3 mt-2" style={{ opacity: 0 }}>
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
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ bottom: '32px' }}
      >
        <div
          className="relative overflow-hidden"
          style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.4)' }}
        >
          <div
            ref={dotRef}
            className="absolute left-1/2 -translate-x-1/2 rounded-full bg-amber"
            style={{ width: '6px', height: '6px', top: '-6px' }}
          />
        </div>
        <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
          Desplazá
        </span>
      </div>
    </section>
  );
}
