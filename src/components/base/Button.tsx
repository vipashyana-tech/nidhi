import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../services/utils'

/** Variantes visuales del boton. */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

/** Tamanos del boton. */
export type ButtonSize = 'sm' | 'md' | 'lg'

/** Props del componente Button. */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-linear-to-b from-gold-400 to-gold-600 text-brand-950 shadow-sm hover:from-gold-300 hover:to-gold-500 focus-visible:ring-gold-500',
  secondary:
    'bg-brand-800 text-brand-100 shadow-sm hover:bg-brand-700 focus-visible:ring-brand-500',
  outline:
    'border border-brand-600 bg-transparent text-brand-100 shadow-sm hover:bg-brand-800 focus-visible:ring-brand-500',
  ghost:
    'bg-transparent text-brand-100 hover:bg-brand-800 focus-visible:ring-brand-500',
  danger:
    'bg-linear-to-b from-red-500 to-red-600 text-white shadow-sm hover:from-red-600 hover:to-red-700 focus-visible:ring-red-500',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

/**
 * Boton reutilizable con variantes, tamanos e iconos opcionales.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-950',
        'disabled:cursor-not-allowed disabled:opacity-60',
        'active:scale-[0.98]',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-950/30 border-t-brand-950" />
      )}
      {!loading && leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  )
}

export default Button
