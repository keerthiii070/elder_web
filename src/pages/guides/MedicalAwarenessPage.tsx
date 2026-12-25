import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Droplet, FlaskConical, Heart, HeartPulse } from 'lucide-react'

const categories = [
  {
    title: 'Blood Sugar',
    subtitle: 'Glucose monitoring & trends',
    icon: Droplet,
    iconBg: '#FFEBEE',
    iconTint: '#EF5350',
    shapeColor: '#FFF5F5',
    to: '/medical-guides/glucose',
  },
  {
    title: 'BP Readings',
    subtitle: 'Systolic & Diastolic history',
    icon: Heart,
    iconBg: '#E3F2FD',
    iconTint: '#42A5F5',
    shapeColor: '#F5F9FF',
    to: '/medical-guides/bp',
  },
  {
    title: 'Cholesterol Levels',
    subtitle: 'LDL, HDL & Triglycerides',
    icon: HeartPulse,
    iconBg: '#FFF9C4',
    iconTint: '#FBC02D',
    shapeColor: '#FFFFF0',
    to: '/medical-guides/cholesterol',
  },
  {
    title: 'Common Lab Tests',
    subtitle: 'CBC, BMP & Explanations',
    icon: FlaskConical,
    iconBg: '#E0F2F1',
    iconTint: '#26A69A',
    shapeColor: '#F0FFFE',
    to: '/medical-guides/lab-terms',
  },
]

export function MedicalAwarenessPage() {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-screen px-6 sm:px-10 py-8"
      style={{ background: 'linear-gradient(180deg, #E0C3FC 0%, #F8FAFC 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-8 h-8 rounded-full bg-white/50 hover:bg-white/80 flex items-center justify-center text-[#8E6CEF] shrink-0 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[32px] font-extrabold text-[#1A1C1E] leading-[40px]">
            Medical Awareness
          </h1>
        </div>

        <section className="space-y-6">
          <h2 className="text-[20px] font-bold text-[#1A1C1E]">Categories</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(({ title, subtitle, icon: Icon, iconBg, iconTint, shapeColor, to }) => (
              <button
                key={title}
                type="button"
                onClick={() => navigate(to)}
                className="relative overflow-hidden rounded-[32px] bg-white p-4 h-[160px] text-left shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div
                  className="pointer-events-none absolute -top-5 -right-10 w-[80px] h-[80px] rounded-full"
                  style={{ backgroundColor: shapeColor }}
                />
                <div
                  className="relative z-10 w-10 h-10 rounded-[12px] flex items-center justify-center"
                  style={{ backgroundColor: iconBg, color: iconTint }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <p className="text-[16px] font-bold text-[#1A1C1E] leading-[20px]">{title}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5 leading-[14px]">{subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
