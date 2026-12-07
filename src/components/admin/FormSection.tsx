import { ReactNode } from 'react';

export interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <div className="bg-[#ECE6DA] border border-[#1C1917]/12 p-5 sm:p-7 space-y-6">
      <div className="border-b border-[#1C1917]/10 pb-4">
        <h3 className="text-xl font-serif font-light text-[#1C1917]">
          {title}
        </h3>
        {description && (
          <p className="text-xs text-[#665E54] font-sans mt-1">
            {description}
          </p>
        )}
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}
