import { Search } from 'lucide-react';

export interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#665E54] pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-3.5 py-2 min-h-[42px] bg-[#FAF8F3] border border-[#1C1917]/15 text-base sm:text-sm text-[#1C1917] placeholder:text-[#665E54]/60 focus:outline-none focus:border-[#9E472A] transition-colors"
      />
    </div>
  );
}
