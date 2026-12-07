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
    <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 flex items-start justify-between transition-all duration-200 hover:border-[#9E472A]/60 h-full">
      <div className="space-y-1.5">
        <span className="text-[10px] font-medium text-[#665E54] uppercase tracking-[0.22em] block font-sans">
          {title}
        </span>
        <div className="text-3xl font-serif font-light text-[#1C1917] tracking-tight">
          {value}
        </div>
        {change && (
          <span className="text-[11px] text-[#9E472A] font-medium inline-block font-sans">
            {change}
          </span>
        )}
        {description && (
          <p className="text-xs text-[#665E54] pt-0.5 font-sans">{description}</p>
        )}
      </div>

      <div className="p-2.5 bg-[#F5F1E8] border border-[#1C1917]/10 text-[#9E472A]">
        <Icon className="w-4 h-4" />
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E472A]">
        {card}
      </Link>
    );
  }

  return card;
}
