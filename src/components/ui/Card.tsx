import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

export function Card({
  className,
  interactive = false,
  padding = 'md',
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl bg-surface border border-slate-200/80 shadow-[var(--shadow-card)]',
        interactive &&
          'transition-all duration-200 ease-out hover:border-brand-200 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5',
        paddingMap[padding],
        className,
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1 mb-4', className)} {...props} />
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-lg font-bold text-brand-900 leading-snug', className)}
      {...props}
    />
  )
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-ink-muted', className)} {...props} />
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(className)} {...props} />
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mt-5 pt-4 border-t border-slate-100 flex items-center gap-3', className)}
      {...props}
    />
  )
}

export type StatTone = 'brand' | 'health' | 'hydration' | 'caution' | 'emergency'

const toneClasses: Record<StatTone, string> = {
  brand: 'bg-brand-50 text-brand-600',
  health: 'bg-health-50 text-health-700',
  hydration: 'bg-hydration-50 text-hydration-700',
  caution: 'bg-caution-50 text-caution-700',
  emergency: 'bg-emergency-50 text-emergency-600',
}

export interface StatCardProps {
  label: string
  value: ReactNode
  subtitle?: string
  icon: ReactNode
  tone?: StatTone
  action?: ReactNode
  className?: string
}

export function StatCard({
  label,
  value,
  subtitle,
  icon,
  tone = 'brand',
  action,
  className,
}: StatCardProps) {
  return (
    <Card className={cn('flex flex-col justify-between gap-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <p className="text-sm font-medium text-ink-muted truncate">{label}</p>
          <p className="text-2xl sm:text-[28px] font-bold text-brand-900 tabular-nums leading-tight">
            {value}
          </p>
        </div>
        <div
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
            toneClasses[tone],
          )}
          aria-hidden="true"
        >
          {icon}
        </div>
      </div>
      {(subtitle || action) && (
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
          <span className="text-xs text-slate-500">{subtitle}</span>
          {action}
        </div>
      )}
    </Card>
  )
}
