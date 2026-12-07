import { ReactNode } from 'react';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, eyebrow, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#1C1917]/12 mb-7 sm:mb-8">
      <div>
        {eyebrow && (
          <span className="block font-sans text-[10px] tracking-[0.24em] uppercase text-[#9E472A] mb-1.5">
            {eyebrow}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-serif font-light text-[#1C1917] tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[#665E54] font-sans mt-1.5 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}
