import { ReactNode } from 'react';

export interface SectionLabelProps {
  children: ReactNode;
  index?: string;
  className?: string;
  tone?: 'default' | 'light';
}

export function SectionLabel({
  children,
  index,
  className = '',
  tone = 'default',
}: SectionLabelProps) {
  const accentColor = tone === 'light' ? 'text-[#D69F83]' : 'text-[#9E472A]';
  const indexColor = tone === 'light' ? 'text-[#F5F1E8]/50' : 'text-[#665E54]';
  const ruleColor = tone === 'light' ? 'bg-[#D69F83]/50' : 'bg-[#9E472A]/50';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {index && (
        <span className={`font-sans text-[11px] tracking-[0.25em] uppercase ${indexColor}`}>
          {index}
        </span>
      )}
      <span className={`w-6 h-[1px] ${ruleColor}`} aria-hidden="true" />
      <span className={`font-sans text-[11px] tracking-[0.26em] uppercase font-medium ${accentColor}`}>
        {children}
      </span>
    </div>
  );
}
