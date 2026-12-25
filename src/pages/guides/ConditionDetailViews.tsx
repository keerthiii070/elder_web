import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Accessibility,
  Activity,
  AlertTriangle,
  ArrowLeft,
  Ban,
  BatteryWarning,
  BellRing,
  Brain,
  BriefcaseMedical,
  Calendar,
  CheckCircle2,
  Droplet,
  Droplets,
  EyeOff,
  Flame,
  Footprints,
  Frown,
  Grid2x2,
  Heart,
  Info,
  Lightbulb,
  MapPin,
  Maximize2,
  Meh,
  MessageSquare,
  Pill,
  PlusSquare,
  Ruler,
  Sun,
  ThumbsUp,
  TrendingUp,
  Utensils,
  Waves,
  Wind,
  X,
  Zap,
  ShieldAlert,
  BarChart3,
} from 'lucide-react'

function ConditionShell({
  color,
  headerContent,
  children,
}: {
  color: string
  headerContent: ReactNode
  children: ReactNode
}) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pb-10">
      <header
        className="relative w-full rounded-b-[40px] px-6 sm:px-10 py-6 overflow-hidden"
        style={{ backgroundColor: color }}
      >
        <div className="pointer-events-none absolute -top-8 right-6 w-[150px] h-[150px] rounded-full bg-white/10" />
        <div className="max-w-5xl mx-auto relative z-10">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="mt-4">{headerContent}</div>
        </div>
      </header>
      <main className="max-w-5xl w-full mx-auto px-6 sm:px-10 pt-6 space-y-6">{children}</main>
    </div>
  )
}

export function ArthritisDetailView() {
  return (
    <ConditionShell
      color="#B191FF"
      headerContent={
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0">
            <Accessibility className="w-7 h-7 text-[#B191FF]" />
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.5px] text-white/80">
              CONDITION LIBRARY
            </p>
            <h1 className="text-[28px] sm:text-[32px] font-extrabold text-white leading-tight">
              Arthritis
            </h1>
          </div>
        </div>
      }
    >
      {/* What it is */}
      <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-start gap-4">
        <div className="w-9 h-9 rounded-full bg-[#F3E5F5] flex items-center justify-center shrink-0">
          <Info className="w-5 h-5 text-[#9C27B0]" />
        </div>
        <div>
          <h2 className="text-[17px] font-bold text-[#1A1C1E]">What it is</h2>
          <p className="mt-1.5 text-[13px] text-gray-500 leading-[20px]">
            Arthritis is the swelling and tenderness of one or more joints. The main symptoms are
            joint pain and stiffness, which typically worsen with age.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Common Symptoms */}
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#FFEBEE] flex items-center justify-center shrink-0">
              <X className="w-5 h-5 text-[#EF5350]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1C1E]">Common Symptoms</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Pain', Icon: Frown },
              { label: 'Stiffness', Icon: Ban },
              { label: 'Swelling', Icon: Maximize2 },
              { label: 'Less Motion', Icon: Footprints },
            ].map(({ label, Icon }) => (
              <div
                key={label}
                className="h-[74px] rounded-[12px] bg-[#F8FAFC] flex flex-col items-center justify-center gap-1"
              >
                <Icon className="w-5 h-5 text-[#B191FF]" />
                <span className="text-[12px] text-gray-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* What to Avoid */}
        <div className="rounded-[24px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden flex">
          <div className="w-1 bg-[#FF9800] shrink-0" />
          <div className="p-5 flex-1 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-full bg-[#FFF3E0] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-[#FF9800]" />
              </div>
              <h2 className="text-[17px] font-bold text-[#1A1C1E]">What to Avoid</h2>
            </div>
            <ul className="space-y-2">
              {[
                'High-impact exercises like running.',
                'Processed foods and excessive sugar.',
                'Sitting still for prolonged periods.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[13px] text-gray-500">
                  <X className="w-4 h-4 text-[#EF5350] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Daily Care Tips */}
        <div
          className="rounded-[24px] p-5 space-y-4 text-white"
          style={{ background: 'linear-gradient(180deg, #B191FF 0%, #8E6CEF 100%)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-bold">Daily Care Tips</h2>
            <Heart className="w-5 h-5 text-white/80" />
          </div>
          <div className="space-y-3">
            <div className="rounded-[12px] bg-white/20 p-3 flex items-center gap-3 text-[14px]">
              <Waves className="w-5 h-5 shrink-0" />
              <span>Try water aerobics</span>
            </div>
            <div className="rounded-[12px] bg-white/20 p-3 flex items-center gap-3 text-[14px]">
              <Flame className="w-5 h-5 shrink-0" />
              <span>Use hot &amp; cold therapy</span>
            </div>
          </div>
        </div>

        {/* When to see a doctor */}
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#E3F2FD] flex items-center justify-center shrink-0">
              <BriefcaseMedical className="w-5 h-5 text-[#2196F3]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1C1E]">When to see a doctor</h2>
          </div>
          <p className="text-[13px] text-gray-500 leading-[20px]">
            Seek immediate medical attention if you have red, swollen joints and a fever, or if
            joint pain persists for more than 3 days.
          </p>
        </div>
      </div>
    </ConditionShell>
  )
}

export function HypertensionDetailView() {
  return (
    <ConditionShell
      color="#8E6CEF"
      headerContent={
        <div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[12px] bg-white/20 text-white text-[12px] font-bold mb-2">
            Condition Library <BriefcaseMedical className="w-3.5 h-3.5" />
          </span>
          <h1 className="text-[32px] font-extrabold text-white leading-tight">
            High Blood Pressure
          </h1>
          <p className="text-[16px] text-white/80">Hypertension</p>
        </div>
      }
    >
      <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-[#F3E5F5] flex items-center justify-center shrink-0">
          <Info className="w-5 h-5 text-[#9C27B0]" />
        </div>
        <div>
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">What is it?</h2>
          <p className="mt-1 text-[14px] text-gray-500 leading-[20px]">
            High blood pressure, or hypertension, is a condition where the force of the blood
            against your artery walls is high enough that it may eventually cause health problems,
            such as heart disease.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#FFEBEE] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#EF5350]" />
            </div>
            <h2 className="text-[18px] font-bold text-[#1A1C1E]">Common Symptoms</h2>
          </div>
          <ul className="space-y-2">
            {[
              'Severe headaches',
              'Nosebleed',
              'Fatigue or confusion',
              'Vision problems',
            ].map((s) => (
              <li key={s} className="flex items-center gap-3 text-[14px] text-gray-500">
                <CheckCircle2 className="w-[18px] h-[18px] text-[#4CAF50] shrink-0" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-[16px] bg-[#FFFDE7] p-3 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-[#FBC02D] shrink-0" />
            <p className="text-[12px] text-[#5D4037]">
              Note: Often has no symptoms. Regular checks are vital.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)] min-h-[170px]">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center">
                <Ban className="w-5 h-5 text-gray-500" />
              </div>
              <h3 className="mt-3 text-[16px] font-bold text-[#1A1C1E]">Avoid</h3>
              <p className="mt-1 text-[12px] text-gray-500 leading-[16px]">
                Limit salt intake (sodium). Reduce alcohol and stress.
              </p>
            </div>
            <div className="rounded-[24px] bg-[#F3E5F5]/60 p-4 min-h-[170px]">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <Heart className="w-5 h-5 text-[#8E6CEF]" />
              </div>
              <h3 className="mt-3 text-[16px] font-bold text-[#8E6CEF]">Daily Care</h3>
              <p className="mt-1 text-[12px] text-gray-500 leading-[16px]">
                30 mins active walking. Eat plenty of fruits.
              </p>
            </div>
          </div>

          <div className="rounded-[24px] bg-[#FFEBEE] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-[#B71C1C]">Emergency Warning</h2>
              <BellRing className="w-6 h-6 text-[#EF5350]" />
            </div>
            <p className="text-[14px] text-[#B71C1C]/80 leading-[20px]">
              If your reading is higher than 180/120 mmHg and you have chest pain, shortness of
              breath, or back pain.
            </p>
          </div>
        </div>
      </div>
    </ConditionShell>
  )
}

export function DiabetesDetailView() {
  return (
    <ConditionShell
      color="#8E6CEF"
      headerContent={
        <div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[12px] bg-white/20 text-white text-[12px] font-bold mb-2">
            <BriefcaseMedical className="w-3.5 h-3.5" /> Chronic Condition
          </span>
          <h1 className="text-[32px] font-extrabold text-white leading-tight">Diabetes</h1>
        </div>
      }
    >
      <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-[#F3E5F5] flex items-center justify-center shrink-0">
          <Info className="w-5 h-5 text-[#9C27B0]" />
        </div>
        <div>
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">What is it?</h2>
          <p className="mt-1 text-[14px] text-gray-500 leading-[20px]">
            A condition where your body struggles to regulate sugar levels. It&apos;s like a traffic
            jam for energy in your blood, requiring careful management of diet and activity.
          </p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-[18px] font-bold text-[#1A1C1E]">Common Symptoms</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Excess Thirst', Icon: Droplets, tint: '#FF9800' },
            { label: 'Frequent Urination', Icon: Droplet, tint: '#2196F3' },
            { label: 'Blurry Vision', Icon: EyeOff, tint: '#EF5350' },
            { label: 'Fatigue', Icon: BatteryWarning, tint: '#4CAF50' },
          ].map(({ label, Icon, tint }) => (
            <div
              key={label}
              className="h-[100px] rounded-[20px] bg-[#F1F3F5] flex flex-col items-center justify-center gap-2 text-center px-2"
            >
              <Icon className="w-6 h-6" style={{ color: tint }} />
              <span className="text-[13px] font-medium text-[#1A1C1E]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#1A1C1E]">What to Avoid</h2>
            <Ban className="w-5 h-5 text-[#EF5350]" />
          </div>
          <ul className="space-y-2">
            {[
              'Sugary drinks and sodas',
              'Processed white bread & pasta',
              'Skipping meals frequently',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[14px] text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF5350] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <section className="space-y-3">
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">Daily Care Tips</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)] min-h-[140px]">
              <div className="w-10 h-10 rounded-[12px] bg-[#E8F5E9] flex items-center justify-center">
                <Utensils className="w-5 h-5 text-[#4CAF50]" />
              </div>
              <h3 className="mt-3 text-[15px] font-bold text-[#1A1C1E]">Balanced Diet</h3>
              <p className="mt-1 text-[12px] text-gray-500 leading-[16px]">
                Focus on fiber and leafy greens.
              </p>
            </div>
            <div className="rounded-[24px] bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)] min-h-[140px]">
              <div className="w-10 h-10 rounded-[12px] bg-[#E3F2FD] flex items-center justify-center">
                <Footprints className="w-5 h-5 text-[#2196F3]" />
              </div>
              <h3 className="mt-3 text-[15px] font-bold text-[#1A1C1E]">Active Living</h3>
              <p className="mt-1 text-[12px] text-gray-500 leading-[16px]">
                Walk for 20 mins daily.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="rounded-[24px] bg-[#FFF5F5] p-5 space-y-3">
        <div className="flex items-center gap-2">
          <PlusSquare className="w-5 h-5 text-[#EF5350]" />
          <h2 className="text-[16px] font-bold text-[#1A1C1E]">When to see a doctor</h2>
        </div>
        <p className="text-[14px] text-gray-500 leading-[20px]">
          If you experience extreme thirst, sudden weight loss, or cuts that won&apos;t heal,
          please schedule a visit immediately.
        </p>
      </div>
    </ConditionShell>
  )
}

export function HeartDiseaseDetailView() {
  return (
    <ConditionShell
      color="#B191FF"
      headerContent={
        <div className="space-y-4">
          <div className="flex justify-end -mt-10">
            <span className="text-[16px] font-bold text-white">Conditions Library</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-[28px] sm:text-[32px] font-extrabold text-white leading-tight">
                Heart Disease
              </h1>
              <p className="text-[14px] text-white/80">Chronic Condition</p>
            </div>
          </div>
        </div>
      }
    >
      <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-start gap-4">
        <div className="w-9 h-9 rounded-full bg-[#E3F2FD] flex items-center justify-center shrink-0">
          <Info className="w-5 h-5 text-[#2196F3]" />
        </div>
        <div>
          <h2 className="text-[17px] font-bold text-[#1A1C1E]">What it is</h2>
          <p className="mt-2 text-[13px] text-gray-500 leading-[20px]">
            Heart disease describes a range of conditions that affect your heart. Diseases under
            the heart disease umbrella include blood vessel diseases, such as coronary artery
            disease.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#FFF3E0] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#FF9800]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1C1E]">Common Symptoms</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Chest Pain', Icon: Heart },
              { label: 'Shortness of Breath', Icon: Wind },
              { label: 'Fatigue', Icon: Zap },
              { label: 'Irregular Heartbeat', Icon: Activity },
            ].map(({ label, Icon }) => (
              <div
                key={label}
                className="h-[80px] rounded-[16px] bg-[#F8FAFC] flex flex-col items-center justify-center gap-2 px-2 text-center"
              >
                <Icon className="w-5 h-5 text-[#B191FF]" />
                <span className="text-[11px] font-bold text-[#1A1C1E]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#FFEBEE] flex items-center justify-center shrink-0">
              <Ban className="w-5 h-5 text-[#EF5350]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1C1E]">What to Avoid</h2>
          </div>
          <ul className="space-y-2">
            {[
              'Foods high in trans fats and saturated fats.',
              'Excessive alcohol consumption.',
              'Smoking and tobacco use.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[13px] text-gray-500">
                <X className="w-3.5 h-3.5 text-[#EF5350] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#F3E5F5] flex items-center justify-center shrink-0">
              <Pill className="w-5 h-5 text-[#9C27B0]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1C1E]">Daily Care Tips</h2>
          </div>
          <div className="space-y-3">
            {[
              ['1', 'Take prescribed medications on time.'],
              ['2', 'Monitor blood pressure daily.'],
              ['3', 'Engage in 30 mins of light activity.'],
            ].map(([n, text]) => (
              <div key={n} className="flex items-center gap-4">
                <span className="w-7 h-7 rounded-full bg-[#F3E5F5] text-[#9C27B0] text-[12px] font-bold flex items-center justify-center shrink-0">
                  {n}
                </span>
                <span className="text-[13px] text-gray-500">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-[#FFEBEE]/60 p-5 space-y-2">
          <div className="flex items-center gap-3">
            <BriefcaseMedical className="w-6 h-6 text-[#EF5350]" />
            <h2 className="text-[17px] font-bold text-[#EF5350]">Emergency Warning</h2>
          </div>
          <p className="text-[13px] text-[#B71C1C]/75 leading-[18px]">
            If you experience severe chest pain, fainting, or sudden shortness of breath, seek
            emergency medical help immediately.
          </p>
        </div>
      </div>
    </ConditionShell>
  )
}

export function OsteoporosisDetailView() {
  return (
    <ConditionShell
      color="#8E6CEF"
      headerContent={
        <div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[12px] bg-white/20 text-white text-[11px] font-bold">
            <MapPin className="w-3 h-3" /> Bone Health
          </span>
          <h1 className="mt-2 text-[32px] font-extrabold text-white leading-tight">
            Osteoporosis
          </h1>
          <p className="text-[12px] text-white/80">Last updated: Oct 24, 2023</p>
        </div>
      }
    >
      <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-start gap-4">
        <div className="w-9 h-9 rounded-[8px] bg-[#F3E5F5] flex items-center justify-center shrink-0">
          <Info className="w-5 h-5 text-[#9C27B0]" />
        </div>
        <div>
          <h2 className="text-[17px] font-bold text-[#8E6CEF]">What it is</h2>
          <p className="mt-2 text-[13px] text-gray-500 leading-[20px]">
            Osteoporosis causes bones to become weak and brittle — so brittle that a fall or even
            mild stresses like bending over or coughing can cause a fracture. It occurs when the
            creation of new bone doesn&apos;t keep up with the loss of old bone.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-[8px] bg-[#F3E5F5] flex items-center justify-center shrink-0">
              <Grid2x2 className="w-5 h-5 text-[#9C27B0]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#8E6CEF]">Common Symptoms</h2>
          </div>
          <div className="space-y-3">
            {[
              { Icon: AlertTriangle, text: 'Back pain, often caused by a fractured or collapsed vertebra.' },
              { Icon: Ruler, text: 'Loss of height over time.' },
              { Icon: Accessibility, text: 'A stooped posture.' },
              { Icon: BarChart3, text: 'Bones that break much more easily than expected.' },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-start gap-3 text-[13px] text-gray-500 leading-[18px]">
                <Icon className="w-4 h-4 text-[#FF9800] shrink-0 mt-0.5" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)] min-h-[120px]">
              <div className="w-8 h-8 rounded-full bg-[#FFEBEE] flex items-center justify-center">
                <ShieldAlert className="w-4 h-4 text-[#EF5350]" />
              </div>
              <h3 className="mt-2 text-[14px] font-bold text-[#1A1C1E]">Avoid This</h3>
              <p className="text-[11px] text-gray-500">High-impact exercises, excess...</p>
            </div>
            <div className="rounded-[24px] bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)] min-h-[120px]">
              <div className="w-8 h-8 rounded-full bg-[#E3F2FD] flex items-center justify-center">
                <BriefcaseMedical className="w-4 h-4 text-[#2196F3]" />
              </div>
              <h3 className="mt-2 text-[14px] font-bold text-[#1A1C1E]">See Doctor</h3>
              <p className="text-[11px] text-gray-500">
                Early menopause or family history of hip...
              </p>
            </div>
          </div>

          <div
            className="rounded-[24px] p-5 text-white space-y-4"
            style={{ background: 'linear-gradient(180deg, #B191FF 0%, #8E6CEF 100%)' }}
          >
            <div className="flex items-center gap-2">
              <Sun className="w-5 h-5" />
              <h2 className="text-[17px] font-bold">Daily Care Tips</h2>
            </div>
            <div className="space-y-2.5">
              {[
                ['1', 'Take adequate Calcium & Vitamin D.'],
                ['2', 'Perform weight-bearing exercises.'],
                ['3', 'Maintain a healthy body weight.'],
              ].map(([n, text]) => (
                <div key={n} className="flex items-center gap-3 text-[13px]">
                  <span className="w-6 h-6 rounded-full bg-white/20 text-[11px] font-bold flex items-center justify-center shrink-0">
                    {n}
                  </span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ConditionShell>
  )
}

export function AlzheimerDetailView() {
  return (
    <ConditionShell
      color="#8E6CEF"
      headerContent={
        <div className="flex flex-col items-center text-center pb-2">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <Brain className="w-9 h-9 text-white" />
          </div>
          <h1 className="mt-3 text-[28px] sm:text-[32px] font-extrabold text-white">
            Alzheimer&apos;s
          </h1>
        </div>
      }
    >
      <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-start gap-4">
        <div className="w-9 h-9 rounded-[8px] bg-[#F3E5F5] flex items-center justify-center shrink-0">
          <Info className="w-5 h-5 text-[#9C27B0]" />
        </div>
        <div>
          <h2 className="text-[17px] font-bold text-[#1A1C1E]">What it is</h2>
          <p className="mt-2 text-[14px] text-gray-500 leading-[20px]">
            A progressive disease that destroys memory and other important mental functions. It is
            the most common cause of dementia among older adults.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-[8px] bg-[#FFEBEE] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#EF5350]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1C1E]">Common Symptoms</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Memory Loss', Icon: Brain },
              { label: 'Confusion', Icon: MessageSquare },
              { label: 'Planning Issues', Icon: Calendar },
              { label: 'Withdrawal', Icon: Meh },
            ].map(({ label, Icon }) => (
              <div
                key={label}
                className="h-[90px] rounded-[20px] bg-[#F8FAFC] flex flex-col items-center justify-center gap-2 px-2 text-center"
              >
                <Icon className="w-6 h-6 text-[#8E6CEF]" />
                <span className="text-[11px] font-bold text-[#1A1C1E]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-[8px] bg-[#E8F5E9] flex items-center justify-center shrink-0">
              <ThumbsUp className="w-5 h-5 text-[#4CAF50]" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1C1E]">Daily Care Tips</h2>
          </div>
          <div className="space-y-2.5">
            {[
              'Establish a routine to make the day more predictable.',
              'Use simple words and short sentences when speaking.',
              'Keep the environment safe and free of clutter.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 text-[13px] text-gray-500 leading-[18px]">
                <CheckCircle2 className="w-[18px] h-[18px] text-[#4CAF50] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[24px] bg-[#E3F2FD]/60 p-5 space-y-2">
        <div className="flex items-center gap-3">
          <BriefcaseMedical className="w-6 h-6 text-[#2196F3]" />
          <h2 className="text-[17px] font-bold text-[#2196F3]">When to see a doctor</h2>
        </div>
        <p className="text-[14px] text-gray-500 leading-[20px]">
          If you notice memory problems or other symptoms of dementia in yourself or a loved one,
          schedule an appointment immediately.
        </p>
      </div>
    </ConditionShell>
  )
}

export { TrendingUp }
