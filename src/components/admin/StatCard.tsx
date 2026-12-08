import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  description?: string;
  to?: string;
}

export function StatCard({ title, value, icon: Icon, change, description, to }: StatCardProps) {
  const card = (
    <div className="bg-[#F4F4F5] border border-[#0A0A0A]/12 p-5 flex items-start justify-between transition-all duration-200 hover:border-[#0A0A0A]/60 h-full">
      <div className="space-y-1.5">
        <span className="text-[10px] font-medium text-[#525252] uppercase tracking-[0.22em] block font-sans">
          {title}
        </span>
        <div className="text-3xl font-serif font-light text-[#0A0A0A] tracking-tight">
          {value}
        </div>
        {change && (
          <span className="text-[11px] text-[#0A0A0A] font-medium inline-block font-sans">
            {change}
          </span>
        )}
        {description && (
          <p className="text-xs text-[#525252] pt-0.5 font-sans">{description}</p>
        )}
      </div>

      <div className="p-2.5 bg-[#FFFFFF] border border-[#0A0A0A]/10 text-[#0A0A0A]">
        <Icon className="w-4 h-4" />
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]">
        {card}
      </Link>
    );
  }

  return card;
}
