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
  const accentColor = tone === 'light' ? 'text-[#E5E5E5]' : 'text-[#0A0A0A]';
  const indexColor = tone === 'light' ? 'text-[#FFFFFF]/50' : 'text-[#525252]';
  const ruleColor = tone === 'light' ? 'bg-[#E5E5E5]/50' : 'bg-[#0A0A0A]/50';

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
