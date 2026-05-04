import { useScrollReveal } from '@/hooks/useScrollReveal';

interface SectionHeaderProps {
  label: string;
  headline: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeader({ label, headline, subtitle, align = 'left', dark = true }: SectionHeaderProps) {
  const ref = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1 });

  const alignClass = align === 'center' ? 'text-center mx-auto' : '';
  const headlineColor = dark ? 'text-white' : 'text-black';
  const subtitleColor = dark ? 'text-medium-gray' : 'text-medium-gray';

  return (
    <div ref={ref} className={`mb-12 ${alignClass}`} style={{ maxWidth: subtitle ? '800px' : undefined }}>
      <p className="text-base font-semibold uppercase tracking-wider text-amber mb-4">
        {label}
      </p>
      <h2 className={`text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-tight ${headlineColor} ${align === 'center' ? 'mx-auto' : ''}`} style={{ maxWidth: '800px' }}>
        {headline}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl font-normal mt-4 leading-relaxed ${subtitleColor} ${align === 'center' ? 'mx-auto' : ''}`} style={{ maxWidth: '560px' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
