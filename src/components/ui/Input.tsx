import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: string
  leftIcon?: ReactNode
  rightElement?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, leftIcon, rightElement, id, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className="pointer-events-none absolute left-3.5 flex items-center text-slate-400"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={Boolean(error) || undefined}
            className={cn(
              'w-full h-11 rounded-xl border bg-white px-3.5 text-[15px] text-ink placeholder:text-slate-400',
              'transition-all duration-150 ease-out',
              'focus:outline-none focus:ring-4',
              error
                ? 'border-emergency-500 focus:border-emergency-600 focus:ring-emergency-500/15'
                : 'border-slate-200 hover:border-slate-300 focus:border-brand-600 focus:ring-brand-500/15',
              'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
              leftIcon && 'pl-10',
              rightElement && 'pr-11',
              className,
            )}
            {...props}
          />
          {rightElement && (
            <span className="absolute right-2.5 flex items-center">{rightElement}</span>
          )}
        </div>
        {error ? (
          <p className="text-xs font-medium text-emergency-600" role="alert">
            {error}
          </p>
        ) : (
          helperText && <p className="text-xs text-slate-500">{helperText}</p>
        )}
      </div>
    )
  },
)

Input.displayName = 'Input'

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, helperText, error, id, rows = 4, ...props }, ref) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          aria-invalid={Boolean(error) || undefined}
          className={cn(
            'w-full rounded-xl border bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-slate-400 resize-y',
            'transition-all duration-150 ease-out focus:outline-none focus:ring-4',
            error
              ? 'border-emergency-500 focus:border-emergency-600 focus:ring-emergency-500/15'
              : 'border-slate-200 hover:border-slate-300 focus:border-brand-600 focus:ring-brand-500/15',
            'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
            className,
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs font-medium text-emergency-600" role="alert">
            {error}
          </p>
        ) : (
          helperText && <p className="text-xs text-slate-500">{helperText}</p>
        )}
      </div>
    )
  },
)

TextArea.displayName = 'TextArea'

export interface SelectOption {
  label: string
  value: string
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  helperText?: string
  error?: string
  options: SelectOption[]
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, helperText, error, options, placeholder, id, ...props }, ref) => {
    const generatedId = useId()
    const selectId = id ?? generatedId

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={Boolean(error) || undefined}
            className={cn(
              'w-full h-11 appearance-none rounded-xl border bg-white pl-3.5 pr-10 text-[15px] text-ink',
              'transition-all duration-150 ease-out focus:outline-none focus:ring-4',
              error
                ? 'border-emergency-500 focus:border-emergency-600 focus:ring-emergency-500/15'
                : 'border-slate-200 hover:border-slate-300 focus:border-brand-600 focus:ring-brand-500/15',
              'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
              className,
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
        </div>
        {error ? (
          <p className="text-xs font-medium text-emergency-600" role="alert">
            {error}
          </p>
        ) : (
          helperText && <p className="text-xs text-slate-500">{helperText}</p>
        )}
      </div>
    )
  },
)

Select.displayName = 'Select'
