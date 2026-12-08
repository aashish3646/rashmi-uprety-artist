import { ContentStatus, InquiryStatus } from '../../types/admin';

export interface StatusBadgeProps {
  status: ContentStatus | InquiryStatus | string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  let styles = 'bg-[#FFFFFF] text-[#525252] border-[#0A0A0A]/15';
  let dot = 'bg-[#525252]';

  if (status === 'Published') {
    styles = 'bg-emerald-950/8 text-emerald-800 border-emerald-700/25';
    dot = 'bg-emerald-600';
  } else if (status === 'Draft' || status === 'New') {
    styles = 'bg-[#0A0A0A]/10 text-[#0A0A0A] border-[#0A0A0A]/25';
    dot = 'bg-[#0A0A0A]';
  } else if (status === 'Read') {
    styles = 'bg-sky-950/8 text-sky-800 border-sky-700/25';
    dot = 'bg-sky-600';
  } else if (status === 'Archived') {
    styles = 'bg-[#0A0A0A]/6 text-[#525252] border-[#0A0A0A]/12';
    dot = 'bg-[#525252]';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-[10px] tracking-[0.16em] uppercase font-medium border font-sans ${styles}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dot}`} />
      {status}
    </span>
  );
}
