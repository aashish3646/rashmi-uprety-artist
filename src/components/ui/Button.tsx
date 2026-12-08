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
    'group inline-flex items-center justify-center gap-3 font-sans text-[11px] sm:text-xs tracking-[0.22em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:
      'bg-[#0A0A0A] text-[#FFFFFF] px-6 sm:px-7 min-h-[46px] py-3 hover:bg-[#0A0A0A] hover:text-[#FFFFFF] font-medium shadow-sm',
    sienna:
      'bg-[#0A0A0A] text-[#FFFFFF] px-6 sm:px-7 min-h-[46px] py-3 hover:bg-[#0A0A0A] hover:text-[#FFFFFF] font-medium shadow-sm',
    ivory:
      'bg-[#FFFFFF] text-[#0A0A0A] px-6 sm:px-7 min-h-[46px] py-3 hover:bg-[#0A0A0A] hover:text-[#FFFFFF] font-medium',
    outline:
      'border border-[#0A0A0A]/25 text-[#0A0A0A] px-6 sm:px-7 min-h-[46px] py-3 hover:border-[#0A0A0A] hover:text-[#0A0A0A] bg-transparent',
    text:
      'text-[#0A0A0A] hover:text-[#0A0A0A] py-2 border-b border-[#0A0A0A]/25 hover:border-[#0A0A0A]',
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
