import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../services/utils'

/** Variantes de color del Badge. */
export type BadgeVariant =
  | 'default'
  | 'success'
  | 'danger'
  | 'warning'
  | 'info'
  | 'brand'
  | 'gold'

/** Props del componente Badge. */
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-brand-800 text-brand-200',
  success: 'bg-green-900 text-green-200',
  danger: 'bg-red-900 text-red-200',
  warning: 'bg-yellow-900 text-yellow-200',
  info: 'bg-blue-900 text-blue-200',
  brand: 'bg-brand-900 text-brand-200',
  gold: 'bg-gold-500 text-brand-950',
}

/**
 * Etiqueta de estado reutilizable.
 */
export function Badge({
  variant = 'default',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge
