import { Loader2 } from 'lucide-react'

export function PageLoader() {
  return (
    <div
      className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-500"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-7 w-7 animate-spin text-brand-600" aria-hidden="true" />
      <p className="text-sm font-medium">Loading page...</p>
    </div>
  )
}
