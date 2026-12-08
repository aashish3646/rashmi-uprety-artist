import { ReactNode } from 'react';
import { FolderOpen } from 'lucide-react';

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="bg-[#F4F4F5] border border-[#0A0A0A]/15 border-dashed p-12 text-center flex flex-col items-center justify-center my-6">
      <div className="p-3 bg-[#FFFFFF] text-[#0A0A0A] mb-3 border border-[#0A0A0A]/10">
        <FolderOpen className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-serif text-[#0A0A0A] mb-1">{title}</h3>
      <p className="text-xs sm:text-sm text-[#525252] max-w-sm mb-6 font-sans">{description}</p>
      {action}
    </div>
  );
}
