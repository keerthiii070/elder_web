import type { HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export type BadgeVariant = 'brand' | 'success' | 'info' | 'warning' | 'danger' | 'neutral'

const badgeStyles: Record<BadgeVariant, string> = {
  brand: 'bg-brand-50 text-brand-700 border-brand-200/70',
  success: 'bg-health-50 text-health-700 border-green-200',
  info: 'bg-hydration-50 text-hydration-700 border-blue-200',
  warning: 'bg-caution-50 text-caution-700 border-orange-200',
  danger: 'bg-emergency-50 text-emergency-700 border-red-200',
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
}

const dotStyles: Record<BadgeVariant, string> = {
  brand: 'bg-brand-600',
  success: 'bg-health-500',
  info: 'bg-hydration-500',
  warning: 'bg-caution-500',
  danger: 'bg-emergency-500',
  neutral: 'bg-slate-400',
}

export function Badge({
  className,
  variant = 'neutral',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5 whitespace-nowrap',
        badgeStyles[variant],
        className,
      )}
      {...props}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dotStyles[variant])} />}
      {children}
    </span>
  )
}
