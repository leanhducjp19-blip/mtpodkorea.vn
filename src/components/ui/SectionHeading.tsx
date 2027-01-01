import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <Reveal
      className={`flex flex-col gap-6 ${
        isCenter
          ? 'items-center text-center mx-auto max-w-2xl'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCenter ? 'max-w-2xl' : 'max-w-2xl'}>
        <div
          className={`mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-silver ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          {index && <span className="tabular-nums text-white/45">{index}</span>}
          {index && <span className="h-px w-6 bg-white/20" />}
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-[15px] leading-relaxed text-silver sm:text-base">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
