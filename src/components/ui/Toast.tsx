import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastInput {
  title: string
  description?: string
  type?: ToastType
  duration?: number
}

interface ToastItem extends ToastInput {
  id: number
  type: ToastType
}

interface ToastContextValue {
  showToast: (toast: ToastInput) => void
  dismissToast: (id: number) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const toastMeta: Record<
  ToastType,
  { icon: typeof CheckCircle2; classes: string; iconClasses: string }
> = {
  success: {
    icon: CheckCircle2,
    classes: 'border-green-200 bg-white',
    iconClasses: 'text-health-700 bg-health-50',
  },
  error: {
    icon: XCircle,
    classes: 'border-red-200 bg-white',
    iconClasses: 'text-emergency-600 bg-emergency-50',
  },
  warning: {
    icon: AlertTriangle,
    classes: 'border-orange-200 bg-white',
    iconClasses: 'text-caution-700 bg-caution-50',
  },
  info: {
    icon: Info,
    classes: 'border-brand-200 bg-white',
    iconClasses: 'text-brand-600 bg-brand-50',
  },
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const idRef = useRef(0)

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const showToast = useCallback(
    ({ title, description, type = 'info', duration = 4000 }: ToastInput) => {
      const id = ++idRef.current
      setToasts((prev) => [...prev.slice(-3), { id, title, description, type }])

      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id)
        }, duration)
      }
    },
    [dismissToast],
  )

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 w-full max-w-sm px-4 sm:px-0 pointer-events-none"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((toast) => {
          const meta = toastMeta[toast.type]
          const Icon = meta.icon
          return (
            <div
              key={toast.id}
              role="status"
              className={cn(
                'pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-[var(--shadow-dialog)] animate-slide-up',
                meta.classes,
              )}
            >
              <div
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                  meta.iconClasses,
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-brand-900">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 text-xs text-ink-muted">{toast.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return ctx
}
