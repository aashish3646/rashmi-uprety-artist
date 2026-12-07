import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface ButtonProps {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'outline' | 'text' | 'sienna' | 'ivory';
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export function Button({
  children,
  to,
  onClick,
  type = 'button',
  variant = 'text',
  className = '',
  ariaLabel,
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    'group inline-flex items-center justify-center gap-3 font-sans text-[11px] sm:text-xs tracking-[0.22em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E472A] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:
      'bg-[#1C1917] text-[#F5F1E8] px-6 sm:px-7 min-h-[46px] py-3 hover:bg-[#9E472A] hover:text-[#F5F1E8] font-medium shadow-sm',
    sienna:
      'bg-[#9E472A] text-[#F5F1E8] px-6 sm:px-7 min-h-[46px] py-3 hover:bg-[#1C1917] hover:text-[#F5F1E8] font-medium shadow-sm',
    ivory:
      'bg-[#F5F1E8] text-[#1C1917] px-6 sm:px-7 min-h-[46px] py-3 hover:bg-[#9E472A] hover:text-[#F5F1E8] font-medium',
    outline:
      'border border-[#1C1917]/25 text-[#1C1917] px-6 sm:px-7 min-h-[46px] py-3 hover:border-[#9E472A] hover:text-[#9E472A] bg-transparent',
    text:
      'text-[#1C1917] hover:text-[#9E472A] py-2 border-b border-[#1C1917]/25 hover:border-[#9E472A]',
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedStyles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedStyles}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
