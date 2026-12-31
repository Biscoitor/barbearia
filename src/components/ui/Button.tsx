import type { ButtonHTMLAttributes, FC } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  compact?: boolean;
}

export const Button: FC<ButtonProps> = ({
  variant = 'primary',
  compact = false,
  className = '',
  disabled = false,
  type = 'button',
  children,
  ...rest
}) => {
  const sizeClass = compact
    ? 'min-h-[44px] px-5 text-[15px]'
    : 'min-h-[52px] px-7 text-[16px]';

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-[#B83B3E] text-[#FFFFFF] hover:bg-[#D65047] active:bg-[#841F22] shadow-[0_3px_10px_rgba(0,0,0,0.25)] disabled:bg-[#555555] disabled:text-[#B5B5B5] disabled:cursor-not-allowed',
    secondary:
      'bg-transparent text-[#EEEEEE] border border-[#383838] hover:border-[#841F22] hover:bg-[#171717] active:bg-[#222222] disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
      'bg-transparent text-[#EEEEEE] hover:text-[#FFFFFF] hover:bg-[#171717] active:bg-[#222222] disabled:opacity-50 disabled:cursor-not-allowed',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-body font-bold leading-[1.2] whitespace-nowrap shrink-0 cursor-pointer transition-[color,background-color,border-color,box-shadow,transform] duration-200 enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 ${sizeClass} ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
