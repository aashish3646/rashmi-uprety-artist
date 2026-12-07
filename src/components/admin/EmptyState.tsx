import { ReactNode } from 'react';
import { FolderOpen } from 'lucide-react';

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="bg-[#ECE6DA] border border-[#1C1917]/15 border-dashed p-12 text-center flex flex-col items-center justify-center my-6">
      <div className="p-3 bg-[#F5F1E8] text-[#9E472A] mb-3 border border-[#1C1917]/10">
        <FolderOpen className="w-7 h-7" />
      </div>
      <h3 className="text-xl font-serif text-[#1C1917] mb-1">{title}</h3>
      <p className="text-xs sm:text-sm text-[#665E54] max-w-sm mb-6 font-sans">{description}</p>
      {action}
    </div>
  );
}
