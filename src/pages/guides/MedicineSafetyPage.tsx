import { useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  Pill,
  Stethoscope,
  UserCheck,
  Utensils,
} from 'lucide-react'

const items = [
  {
    title: 'Safe Usage Guide',
    subtitle: 'How to take medicines safely',
    icon: Pill,
    iconBg: '#F3E5F5',
    iconTint: '#9C27B0',
    to: '/medical-guides/safe-usage',
  },
  {
    title: 'Common Mistakes',
    subtitle: 'Key errors elders often make',
    icon: UserCheck,
    iconBg: '#E3F2FD',
    iconTint: '#2196F3',
    to: '/medical-guides/common-mistakes',
  },
  {
    title: 'Interactions',
    subtitle: 'Food & medicine compatibility',
    icon: Utensils,
    iconBg: '#FFF3E0',
    iconTint: '#FF9800',
    to: '/medical-guides/interactions',
  },
  {
    title: 'Side Effects',
    subtitle: 'Symptoms to watch for',
    icon: AlertTriangle,
    iconBg: '#FFEBEE',
    iconTint: '#F44336',
    to: '/medical-guides/side-effects',
  },
]

export function MedicineSafetyPage() {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-screen flex flex-col pb-10"
      style={{ background: 'linear-gradient(180deg, #C49BFB 0%, #F8FAFC 100%)' }}
    >
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black shadow-xs"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[16px] font-bold tracking-[1px] text-[#673AB7]">
          SAFETY GUIDE
        </span>
        <div className="w-10" />
      </header>

      <main className="max-w-5xl w-full mx-auto px-6 sm:px-8 pt-5 space-y-8">
        <div className="rounded-[32px] bg-white/90 p-6 sm:p-8 flex items-start justify-between gap-6 shadow-xs">
          <div>
            <h1 className="text-[28px] sm:text-[34px] font-extrabold text-[#4A148C] leading-[34px] sm:leading-[40px]">
              Medicine
              <br />
              Safety First
            </h1>
            <p className="mt-2 text-[14px] text-gray-500 leading-[20px]">
              Your daily guide to safe
              <br />
              medication habits.
            </p>
          </div>
          <div className="w-16 h-16 rounded-full bg-[#F3E5F5] flex items-center justify-center shrink-0">
            <Stethoscope className="w-8 h-8 text-[#9C27B0]" />
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="text-[20px] font-bold text-white drop-shadow-[0_1px_2px_rgba(74,20,140,0.2)]">
            Safety Categories
          </h2>

          <div className="grid md:grid-cols-2 gap-3">
            {items.map(({ title, subtitle, icon: Icon, iconBg, iconTint, to }) => (
              <button
                key={title}
                type="button"
                onClick={() => navigate(to)}
                className="w-full rounded-[24px] bg-white/90 p-4 shadow-xs hover:shadow-md transition-all flex items-center gap-4 text-left"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: iconBg, color: iconTint }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[16px] font-bold text-black">{title}</p>
                  <p className="text-[12px] text-gray-500">{subtitle}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
