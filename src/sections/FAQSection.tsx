import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/SectionHeader';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: '¿Cuál es el tiempo de respuesta promedio?',
    answer:
      'Nuestro tiempo promedio de respuesta en Asunción y Gran Asunción es de 20 a 35 minutos, dependiendo del tráfico y la ubicación. En rutas nacionales, el tiempo puede extenderse según la distancia. Siempre te informamos el tiempo estimado cuando llamás.',
  },
  {
    question: '¿Atienden todos los días del año?',
    answer:
      'Sí. Operamos las 24 horas del día, los 7 días de la semana, incluyendo feriados nacionales. Las emergencias no tienen horario y nosotros tampoco.',
  },
  {
    question: '¿Qué tipos de vehículos atienden?',
    answer:
      'Atendemos autos, camionetas, SUVs, furgones livianos y motocicletas. Para vehículos de carga pesada, contamos con unidades especiales. Consultanos por tu caso particular.',
  },
  {
    question: '¿El servicio tiene costo de despacho?',
    answer:
      'Sí, el costo de despacho varía según la ubicación y el tipo de servicio. Te informamos el costo exacto antes de salir, sin sorpresas. Algunos servicios incluyen el traslado en el precio total.',
  },
  {
    question: '¿Puedo pagar con tarjeta de crédito?',
    answer:
      'Sí, aceptamos pagos en efectivo, tarjeta de crédito y débito. También podés pagar mediante transferencia bancaria o giros. Consultá por opciones de pago a plazos para servicios mayores.',
  },
  {
    question: '¿Cómo hago para contratar el servicio?',
    answer:
      'Simplemente llamanos al número de emergencia o escribinos por WhatsApp. Te pedimos tu ubicación, el problema que tenés y te enviamos la unidad más cercana. También podés contratar un plan anual para flotas.',
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const answerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-white rounded-lg border border-light-gray mb-3 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 md:px-8 py-5 md:py-6 text-left cursor-pointer"
      >
        <span className="text-base md:text-lg font-semibold text-black pr-4">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-black transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        ref={answerRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen ? '300px' : '0px',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <p className="px-6 md:px-8 pb-5 md:pb-6 text-base font-normal text-medium-gray leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.faq-item');
      if (!items) return;

      gsap.fromTo(
        items,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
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
    <section ref={sectionRef} className="w-full bg-gray py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-5 md:px-10">
        <SectionHeader
          label="PREGUNTAS FRECUENTES"
          headline="TODO LO QUE NECESITÁS SABER"
          align="center"
          dark={false}
        />

        <div className="mt-12">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
