import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useNavActive } from '@/hooks/useNavActive';

const navLinks = [
  { label: 'SERVICIOS', href: '#servicios' },
  { label: 'COBERTURA', href: '#cobertura' },
  { label: 'CONTACTO', href: '#contacto' },
];

const sectionIds = ['servicios', 'cobertura', 'contacto'];

interface NavPillProps {
  lenisRef: React.MutableRefObject<import('lenis').default | null>;
}

export function NavPill({ lenisRef }: NavPillProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useNavActive(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -80 });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 md:gap-8 px-5 md:px-6 py-3 rounded-pill transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(38,38,38,0.85)] shadow-glass-scrolled'
            : 'bg-[rgba(38,38,38,0.45)] shadow-glass'
        }`}
        style={{
          backdropFilter: 'blur(24px) saturate(140%)',
          WebkitBackdropFilter: 'blur(24px) saturate(140%)',
          border: '1px solid rgba(229,229,229,0.15)',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(0);
            }
          }}
          className="flex items-center gap-2 shrink-0"
        >
          <img src="/images/logo.png" alt="Gomería Asunción 24/7" className="h-8 w-auto shrink-0" />
          <span className="text-sm font-semibold uppercase tracking-wider text-white hidden sm:inline">
            GOMERÍA ASUNCIÓN 24/7
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${
                activeSection === link.href.slice(1)
                  ? 'text-amber'
                  : 'text-light-gray hover:text-amber'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/595981123456"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-amber text-black text-sm font-semibold uppercase tracking-wider px-5 py-2.5 rounded-pill hover:bg-amber-hover transition-colors duration-300"
        >
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white p-1"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 transition-opacity duration-300 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          background: 'rgba(38,38,38,0.95)',
          backdropFilter: 'blur(32px)',
        }}
      >
        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => handleNavClick(link.href)}
            className={`text-xl font-semibold uppercase tracking-wider transition-colors duration-300 ${
              activeSection === link.href.slice(1)
                ? 'text-amber'
                : 'text-white hover:text-amber'
            }`}
          >
            {link.label}
          </button>
        ))}
        <a
          href="https://wa.me/595981123456"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-amber text-black text-base font-semibold uppercase tracking-wider px-8 py-3 rounded-pill hover:bg-amber-hover transition-colors duration-300 mt-4"
        >
          <MessageCircle size={18} />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
