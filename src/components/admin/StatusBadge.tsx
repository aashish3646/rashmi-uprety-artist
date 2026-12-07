import { ContentStatus, InquiryStatus } from '../../types/admin';

export interface StatusBadgeProps {
  status: ContentStatus | InquiryStatus | string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  let styles = 'bg-[#F5F1E8] text-[#665E54] border-[#1C1917]/15';
  let dot = 'bg-[#665E54]';

  if (status === 'Published') {
    styles = 'bg-emerald-950/8 text-emerald-800 border-emerald-700/25';
    dot = 'bg-emerald-600';
  } else if (status === 'Draft' || status === 'New') {
    styles = 'bg-[#9E472A]/10 text-[#9E472A] border-[#9E472A]/25';
    dot = 'bg-[#9E472A]';
  } else if (status === 'Read') {
    styles = 'bg-sky-950/8 text-sky-800 border-sky-700/25';
    dot = 'bg-sky-600';
  } else if (status === 'Archived') {
    styles = 'bg-[#1C1917]/6 text-[#665E54] border-[#1C1917]/12';
    dot = 'bg-[#665E54]';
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
