import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Facebook, Instagram, Twitter } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const serviceLinks = [
  'Gomería Móvil',
  'Auxilio Mecánico',
  'Remolque',
  'Batería',
  'Cerrajería',
  'Combustible',
];

const companyLinks = [
  'Sobre Nosotros',
  'Cobertura',
  'Contacto',
  'Trabajá con Nosotros',
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-col',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="w-full bg-black border-t border-white/10 pt-16 md:pt-20 pb-8 md:pb-10"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="footer-col">
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/logo.png" alt="Gomería Asunción 24/7" className="h-8 w-auto" />
              <span className="text-base font-semibold uppercase tracking-wider text-white">
                GOMERÍA ASUNCIÓN 24/7
              </span>
            </div>
            <p className="text-sm font-normal text-medium-gray leading-relaxed" style={{ maxWidth: '280px' }}>
              Servicio de auxilio mecánico y gomería móvil en Paraguay. Más de 15 años de experiencia brindando tranquilidad en la ruta.
            </p>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              SERVICIOS
            </h4>
            <ul className="flex flex-col gap-2">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <span className="text-sm font-normal text-medium-gray hover:text-amber transition-colors duration-300 cursor-pointer">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              EMPRESA
            </h4>
            <ul className="flex flex-col gap-2">
              {companyLinks.map((link) => (
                <li key={link}>
                  <span className="text-sm font-normal text-medium-gray hover:text-amber transition-colors duration-300 cursor-pointer">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              CONTACTO
            </h4>
            <ul className="flex flex-col gap-2">
              <li className="text-sm font-normal text-medium-gray">
                Tel: 021 234 567
              </li>
              <li className="text-sm font-normal text-medium-gray">
                WhatsApp: +595 981 123 456
              </li>
              <li className="text-sm font-normal text-medium-gray">
                Email: info@asistenciavial.com.py
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-4">
              <span className="text-medium-gray hover:text-amber transition-colors duration-300 cursor-pointer">
                <Facebook size={20} />
              </span>
              <span className="text-medium-gray hover:text-amber transition-colors duration-300 cursor-pointer">
                <Instagram size={20} />
              </span>
              <span className="text-medium-gray hover:text-amber transition-colors duration-300 cursor-pointer">
                <Twitter size={20} />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 md:mt-16 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs font-normal text-medium-gray">
            © 2025 Gomería Asunción 24/7. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs font-normal text-medium-gray hover:text-amber transition-colors duration-300 cursor-pointer">
              Política de Privacidad
            </span>
            <span className="text-medium-gray">·</span>
            <span className="text-xs font-normal text-medium-gray hover:text-amber transition-colors duration-300 cursor-pointer">
              Términos de Servicio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
