import type { LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  icon?: LucideIcon;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  icon: Icon,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <Reveal
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <div
          className={`section-eyebrow ${isCenter ? 'justify-center' : 'justify-start'}`}
        >
          {Icon && <Icon className="h-3.5 w-3.5" />}
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-[2.6rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
