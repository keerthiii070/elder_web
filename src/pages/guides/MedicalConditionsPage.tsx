import { useNavigate } from 'react-router-dom'
import {
  Accessibility,
  ArrowLeft,
  Brain,
  ChevronRight,
  Droplet,
  Heart,
  HeartPulse,
  User,
} from 'lucide-react'

const conditions = [
  {
    title: 'Arthritis',
    subtitle: 'Joint pain & stiffness',
    icon: Accessibility,
    iconBg: '#F3E5F5',
    iconTint: '#9C27B0',
    to: '/medical-guides/conditions/arthritis',
  },
  {
    title: 'Hypertension',
    subtitle: 'High blood pressure management',
    icon: Heart,
    iconBg: '#FFEBEE',
    iconTint: '#EF5350',
    to: '/medical-guides/conditions/hypertension',
  },
  {
    title: 'Diabetes Type 2',
    subtitle: 'Blood sugar monitoring',
    icon: Droplet,
    iconBg: '#E3F2FD',
    iconTint: '#2196F3',
    to: '/medical-guides/conditions/diabetes',
  },
  {
    title: 'Heart Disease',
    subtitle: 'Cardiovascular health',
    icon: HeartPulse,
    iconBg: '#E8F5E9',
    iconTint: '#4CAF50',
    to: '/medical-guides/conditions/heart-disease',
  },
  {
    title: 'Osteoporosis',
    subtitle: 'Bone density and strength',
    icon: User,
    iconBg: '#FFF3E0',
    iconTint: '#FF9800',
    to: '/medical-guides/conditions/osteoporosis',
  },
  {
    title: "Alzheimer's",
    subtitle: 'Memory and cognitive care',
    icon: Brain,
    iconBg: '#EDE7F6',
    iconTint: '#673AB7',
    to: '/medical-guides/conditions/alzheimer',
  },
]

export function MedicalConditionsPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pb-10">
      <header className="relative w-full bg-[#8E6CEF] rounded-b-[40px] px-6 sm:px-10 py-7 overflow-hidden">
        <div className="pointer-events-none absolute -top-8 right-6 w-[150px] h-[150px] rounded-full bg-white/10" />
        <div className="max-w-6xl mx-auto relative z-10">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white mb-5 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <p className="text-[16px] text-white/80">Healthcare Library</p>
          <h1 className="text-[32px] sm:text-[36px] font-extrabold text-white leading-[38px]">
            Health Conditions
          </h1>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-6 sm:px-10 pt-6 space-y-4">
        <p className="text-[12px] font-bold tracking-[1px] text-gray-500">
          MOST COMMON CONDITIONS
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {conditions.map(({ title, subtitle, icon: Icon, iconBg, iconTint, to }) => (
            <button
              key={title}
              type="button"
              onClick={() => navigate(to)}
              className="rounded-[24px] bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-md transition-all flex items-center gap-4 text-left"
            >
              <div
                className="w-14 h-14 rounded-[16px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: iconBg, color: iconTint }}
              >
                <Icon className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[18px] font-bold text-[#1A1C1E]">{title}</p>
                <p className="text-[13px] text-gray-500">{subtitle}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 shrink-0" />
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
