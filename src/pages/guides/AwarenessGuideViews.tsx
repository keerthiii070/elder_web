import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Droplet,
  Droplets,
  FlaskConical,
  Footprints,
  HeartPulse,
  Info,
  Lightbulb,
  Microscope,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Utensils,
  Waves,
  Zap,
} from 'lucide-react'

function GuideInfoCard({
  title,
  icon,
  tag,
  children,
}: {
  title: string
  icon?: ReactNode
  tag?: string
  children: ReactNode
}) {
  return (
    <div className="rounded-[24px] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.05)] space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">{title}</h2>
        </div>
        {tag && (
          <span className="px-2 py-1 rounded-[8px] bg-[#E0C3FC]/30 text-[#6A1B9A] text-[10px] font-bold">
            {tag}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export function GlucoseGuideView() {
  const navigate = useNavigate()
  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: 'linear-gradient(180deg, rgba(224,195,252,0.3) 0%, #F8FAFC 35%)' }}
    >
      <header className="px-4 sm:px-8 py-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-10 h-10 rounded-full hover:bg-white/60 flex items-center justify-center text-[#6A1B9A]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-[20px] font-bold text-[#6A1B9A] leading-tight">Glucose Guide</h1>
          <p className="text-[12px] text-gray-500">Comprehensive Reference</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 space-y-4">
        <GuideInfoCard
          title="Blood Sugar 101"
          icon={<Droplet className="w-5 h-5 text-[#8E6CEF]" />}
        >
          <p className="text-[14px] text-gray-500 leading-[20px]">
            Blood sugar, or glucose, is the main sugar found in your blood. It comes from the food
            you eat and is your body&apos;s main source of energy. Understanding your levels is the
            first step to better health.
          </p>
        </GuideInfoCard>

        <div className="grid lg:grid-cols-2 gap-4 items-start">
          <GuideInfoCard title="Fasting Glucose" tag="mg/dL">
            <p className="text-[14px] text-gray-500 pb-2">
              This test measures your blood sugar after an overnight fast (not eating for at least
              8 hours). It is usually done first thing in the morning.
            </p>
            <div className="space-y-2">
              {[
                { label: 'Normal', range: '70 - 99', desc: 'Your body is processing sugar effectively.', color: '#4CAF50' },
                { label: 'Prediabetes', range: '100 - 125', desc: 'Levels are higher than normal. Lifestyle changes can often prevent progression.', color: '#FFB300' },
                { label: 'Diabetes', range: '126+', desc: 'A result of 126 mg/dL or higher on two separate tests usually indicates diabetes.', color: '#F44336' },
              ].map((r) => (
                <div
                  key={r.label}
                  className="rounded-[12px] p-3 flex items-start justify-between gap-4 border"
                  style={{ borderColor: `${r.color}33` }}
                >
                  <div>
                    <p className="text-[14px] font-bold" style={{ color: r.color }}>
                      {r.label}
                    </p>
                    <p className="text-[12px] text-gray-500 leading-[16px]">{r.desc}</p>
                  </div>
                  <span className="text-[16px] font-bold text-[#1A1C1E] shrink-0">{r.range}</span>
                </div>
              ))}
            </div>
          </GuideInfoCard>

          <GuideInfoCard
            title="Post-Meal (2 Hours)"
            icon={<Utensils className="w-5 h-5 text-[#8E6CEF]" />}
          >
            <p className="text-[14px] text-gray-500 pb-2">
              Postprandial glucose is measured exactly 2 hours after the start of a meal. This
              shows how well your body manages the influx of sugar from food.
            </p>
            <div className="w-full h-2 rounded bg-gray-300 overflow-hidden">
              <div className="w-[60%] h-full bg-[#4CAF50] rounded" />
            </div>
            <div className="flex justify-between text-[10px] pt-1">
              <span className="text-gray-500">0</span>
              <span className="font-bold text-[#1A1C1E]">140 mg/dL</span>
              <span className="text-gray-500">300+</span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { label: 'Target', value: '< 140', color: '#4CAF50' },
                { label: 'High', value: '> 140', color: '#F44336' },
              ].map((t) => (
                <div
                  key={t.label}
                  className="rounded-[16px] p-3"
                  style={{ backgroundColor: `${t.color}1A` }}
                >
                  <p className="text-[12px] font-bold" style={{ color: t.color }}>
                    {t.label}
                  </p>
                  <p className="text-[18px] font-bold text-[#1A1C1E]">{t.value}</p>
                  <p className="text-[9px] text-gray-500">Recommended for most adults</p>
                </div>
              ))}
            </div>
          </GuideInfoCard>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 items-start">
          {/* Hemoglobin A1c */}
          <div className="rounded-[24px] bg-[#673AB7] text-white p-5 space-y-3">
            <div>
              <h2 className="text-[18px] font-bold">Hemoglobin A1c</h2>
              <p className="text-[12px] text-white/70">The 3-Month Average</p>
            </div>
            <p className="text-[14px] text-white/90 leading-[20px]">
              Unlike daily finger-prick tests which give a snapshot, HbA1c measures the percentage
              of blood sugar attached to hemoglobin over the past 2-3 months.
            </p>
            <div className="space-y-2 pt-1">
              {[
                ['Normal', 'Below 5.7%'],
                ['Prediabetes', '5.7% to 6.4%'],
                ['Diabetes', '6.5% or higher'],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-[12px] bg-white/10 px-3 py-2.5 flex justify-between text-[14px]"
                >
                  <span>{label}</span>
                  <span className="font-bold">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hypoglycemia (Low) */}
          <div className="rounded-[24px] bg-[#FFEBEE] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#F44336]">
              <AlertTriangle className="w-5 h-5" />
              <h2 className="text-[18px] font-bold">Hypoglycemia (Low)</h2>
            </div>
            <p className="text-[14px] text-gray-700 leading-[20px]">
              Blood sugar below 70 mg/dL is considered low. This can be dangerous if not treated
              immediately.
            </p>
            <div className="flex justify-around py-2">
              <div className="flex flex-col items-center gap-1 text-[#F44336]">
                <Droplets className="w-6 h-6" />
                <span className="text-[12px] text-[#1A1C1E]">Sweating</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-[#F44336]">
                <Activity className="w-6 h-6" />
                <span className="text-[12px] text-[#1A1C1E]">Shaking</span>
              </div>
            </div>
            <div className="rounded-[16px] bg-white border border-[#F44336]/30 p-3 text-[13px] text-gray-700">
              Rule of 15: Eat 15g of fast-acting carbs (like juice or candy), wait 15 minutes, and
              check again.
            </div>
          </div>
        </div>

        <GuideInfoCard title="Tips for Management">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                Icon: Droplets,
                title: 'Stay Hydrated',
                desc: 'Drinking water helps your kidneys flush out excess blood sugar through urine.',
              },
              {
                Icon: Footprints,
                title: 'Move After Meals',
                desc: 'A 10-15 minute walk after eating can significantly lower post-meal spikes.',
              },
              {
                Icon: Info,
                title: 'Monitor Regularly',
                desc: 'Keeping track helps you identify patterns and triggers in your diet.',
              },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E0C3FC]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-[18px] h-[18px] text-[#6A1B9A]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#1A1C1E]">{title}</p>
                  <p className="text-[12px] text-gray-500 leading-[16px]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </GuideInfoCard>

        <p className="text-[11px] text-gray-500 pt-2 pb-6">
          This guide is for informational purposes only and does not constitute medical advice.
          Ranges may vary based on age, condition and other factors. Always consult your healthcare
          provider.
        </p>
      </main>
    </div>
  )
}

function ExpandableRow({
  title,
  icon,
  children,
}: {
  title: string
  icon: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-[16px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 text-left"
      >
        {icon}
        <span className="flex-1 font-bold text-[15px] text-[#1A1C1E]">{title}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      {open && <div className="pt-3 text-[13px] text-gray-500 leading-[18px]">{children}</div>}
    </div>
  )
}

export function BPGuideView() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-10">
      <header className="px-4 sm:px-8 py-4 flex items-center gap-3 bg-white border-b border-slate-100">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#1A1C1E]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[20px] font-bold text-[#1A1C1E]">Understanding BP</h1>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 pt-5 space-y-5">
        <div className="rounded-[24px] overflow-hidden bg-white shadow-xs">
          <img
            src="/drawables/pb.png"
            alt="Understanding Blood Pressure"
            className="w-full max-h-[260px] object-cover"
          />
        </div>

        <div>
          <h2 className="text-[24px] font-extrabold text-[#1A1C1E]">What is Blood Pressure?</h2>
          <p className="mt-2 text-[14px] text-gray-500 leading-[20px]">
            Blood pressure is the force of your blood moving through your vessels. It is measured
            with two numbers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              title: 'Systolic',
              tag: 'TOP NUMBER',
              desc: 'Pressure when your heart beats and pushes blood out.',
              Icon: Activity,
              border: '#673AB7',
            },
            {
              title: 'Diastolic',
              tag: 'BOTTOM NUMBER',
              desc: 'Pressure when your heart rests between beats.',
              Icon: HeartPulse,
              border: '#9575CD',
            },
          ].map(({ title, tag, desc, Icon, border }) => (
            <div
              key={title}
              className="rounded-[24px] bg-white p-5 border-2"
              style={{ borderColor: border }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="w-10 h-10 rounded-[12px] flex items-center justify-center"
                  style={{ backgroundColor: `${border}1A`, color: border }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className="px-2 py-1 rounded-[8px] text-[10px] font-bold"
                  style={{ backgroundColor: `${border}0D`, color: border }}
                >
                  {tag}
                </span>
              </div>
              <h3 className="mt-3 text-[18px] font-bold text-[#1A1C1E]">{title}</h3>
              <p className="text-[13px] text-gray-500 mt-1">{desc}</p>
            </div>
          ))}
        </div>

        <section className="space-y-3">
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">Reference Ranges</h2>
          <div className="rounded-[24px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] space-y-4">
            {[
              ['Normal', 'Healthy', '< 120', '< 80', '#4CAF50'],
              ['Elevated', 'Warning', '120-129', '< 80', '#FFB300'],
              ['High (S1)', 'Hypertension', '130-139', '80-89', '#FF9800'],
              ['High (S2)', 'Critical', '140+', '90+', '#F44336'],
            ].map(([label, sub, sys, dia, color]) => (
              <div key={label} className="grid grid-cols-3 items-center">
                <div>
                  <p className="text-[14px] font-bold text-[#1A1C1E]">{label}</p>
                  <p className="text-[11px] font-bold" style={{ color }}>
                    {sub}
                  </p>
                </div>
                <p className="text-center font-bold text-gray-500">{sys}</p>
                <p className="text-center font-bold text-gray-500">{dia}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">Quick Tips</h2>
          <div className="space-y-3">
            <ExpandableRow
              title="Maintain a healthy diet"
              icon={<Utensils className="w-5 h-5 text-[#673AB7] shrink-0" />}
            >
              Eat more fruits, vegetables, and whole grains. Reduce sodium intake.
            </ExpandableRow>
            <ExpandableRow
              title="Stay active"
              icon={<Footprints className="w-5 h-5 text-[#673AB7] shrink-0" />}
            >
              Aim for at least 30 minutes of moderate activity most days of the week.
            </ExpandableRow>
          </div>
        </section>
      </main>
    </div>
  )
}

export function CholesterolGuideView() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-10">
      <header className="px-4 sm:px-8 py-4 flex items-center gap-3 bg-white border-b border-slate-100">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#1A1C1E]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[20px] font-bold text-[#1A1C1E]">Understanding Cholesterol</h1>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 pt-5 space-y-5">
        <div className="rounded-[24px] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.05)] space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EDE7F6] flex items-center justify-center overflow-hidden">
              <img src="/drawables/high.png" alt="" className="w-5 h-5 object-contain" />
            </div>
            <span className="text-[12px] font-bold text-[#673AB7]">DEFINITION</span>
          </div>
          <h2 className="text-[24px] font-extrabold text-[#1A1C1E]">What is Cholesterol?</h2>
          <p className="text-[14px] text-gray-500 leading-[20px]">
            Cholesterol is a waxy substance found in your blood. While your body needs it to build
            healthy cells, high levels can increase your risk of heart disease.
          </p>
          <img
            src="/drawables/high.png"
            alt="What is Cholesterol"
            className="w-full max-h-[240px] object-cover rounded-[16px]"
          />
        </div>

        <section className="space-y-3">
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">Cholesterol Types</h2>
          <div className="space-y-3">
            {[
              {
                title: 'LDL (Bad Cholesterol)',
                subtitle: 'Low-Density Lipoprotein',
                desc: 'LDL is called "bad" cholesterol because it takes cholesterol to your arteries, where it can collect in the artery walls. Too much LDL leads to a buildup of plaque.',
                Icon: TrendingDown,
                bg: '#FFEBEE',
                tint: '#EF5350',
              },
              {
                title: 'HDL (Good Cholesterol)',
                subtitle: 'High-Density Lipoprotein',
                desc: 'Known as "good" cholesterol because it helps remove other forms of cholesterol from your bloodstream. Higher levels are generally better.',
                Icon: TrendingUp,
                bg: '#E8F5E9',
                tint: '#4CAF50',
              },
              {
                title: 'Triglycerides',
                subtitle: 'Type of fat (lipid)',
                desc: "A type of fat found in your blood. When you eat, your body converts any calories it doesn't need to use right away into triglycerides.",
                Icon: Droplet,
                bg: '#FFF9C4',
                tint: '#FBC02D',
              },
            ].map(({ title, subtitle, desc, Icon, bg, tint }) => (
              <TypeExpandableItem
                key={title}
                title={title}
                subtitle={subtitle}
                desc={desc}
                icon={
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: bg, color: tint }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                }
              />
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-[18px] font-bold text-[#1A1C1E]">Healthy Ranges</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <RangeBarCard
              title="LDL Levels"
              optimal="Optimal: < 100 mg/dL"
              gradient="linear-gradient(90deg, #4CAF50 0%, #FFEBEE 50%, #F44336 100%)"
              labels={['GOOD', 'BORDERLINE', 'HIGH']}
            />
            <RangeBarCard
              title="HDL Levels"
              optimal="Optimal: > 60 mg/dL"
              gradient="linear-gradient(90deg, #F44336 0%, #FFEBEE 50%, #4CAF50 100%)"
              labels={['LOW (RISK)', 'MEDIUM', 'HIGH (GOOD)']}
            />
          </div>
        </section>

        <div className="rounded-[16px] bg-[#EDE7F6] p-4 flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center shrink-0">
            <Info className="w-5 h-5 text-[#673AB7]" />
          </div>
          <div>
            <p className="font-bold text-[#673AB7]">Did you know?</p>
            <p className="text-[13px] text-gray-500 leading-[18px]">
              Your body produces all the cholesterol it needs. The rest comes from food derived
              from animals, such as meat, poultry, and dairy products.
            </p>
          </div>
        </div>

        <p className="text-[11px] text-gray-500 leading-[16px] pb-4">
          This information is for educational purposes only and does not constitute medical advice.
          Please consult your doctor for diagnosis and treatment.
        </p>
      </main>
    </div>
  )
}

function TypeExpandableItem({
  title,
  subtitle,
  desc,
  icon,
}: {
  title: string
  subtitle: string
  desc: string
  icon: ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-[16px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-4 text-left"
      >
        {icon}
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[16px] text-[#1A1C1E]">{title}</p>
          <p className="text-[12px] text-gray-500">{subtitle}</p>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      {open && <p className="pt-3 text-[14px] text-gray-500 leading-[20px]">{desc}</p>}
    </div>
  )
}

function RangeBarCard({
  title,
  optimal,
  gradient,
  labels,
}: {
  title: string
  optimal: string
  gradient: string
  labels: string[]
}) {
  return (
    <div className="rounded-[16px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[14px] font-bold text-[#1A1C1E]">{title}</span>
        <span className="px-2 py-1 rounded-[8px] bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-bold">
          {optimal}
        </span>
      </div>
      <div className="w-full h-3 rounded-[6px]" style={{ background: gradient }} />
      <div className="flex justify-between text-[9px] font-bold text-gray-500">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  )
}

interface LabTerm {
  name: string
  category: string
  color: string
  Icon: typeof Droplet
  description: string
  normalRanges: Array<{ label: string; value: string }>
  lowLabel: string
  lowDescription: string
  highDescription: string
}

const labTerms: LabTerm[] = [
  {
    name: 'Hemoglobin (Hb)',
    category: 'HEMATOLOGY',
    Icon: Droplet,
    color: '#EF5350',
    description:
      "A protein in your red blood cells that carries oxygen to your body's organs and tissues and transports carbon dioxide from your organs and tissues back to your lungs. This is a key indicator of your blood's oxygen-carrying capacity.",
    normalRanges: [
      { label: 'Males', value: '13.5 - 17.5 g/dL' },
      { label: 'Females', value: '12.0 - 15.5 g/dL' },
    ],
    lowLabel: 'Anemia',
    lowDescription: 'Can cause fatigue, weakness, and pale skin. Often due to iron deficiency.',
    highDescription: 'May be related to dehydration, smoking, living at high altitudes, or lung disease.',
  },
  {
    name: 'White Blood Cells (WBC)',
    category: 'HEMATOLOGY',
    Icon: Microscope,
    color: '#9575CD',
    description:
      'Cells of the immune system that are involved in protecting the body against both infectious disease and foreign invaders. This count measures the number of white blood cells in a volume of blood.',
    normalRanges: [{ label: 'Normal Range', value: '4,500 to 11,000 WBCs per microliter' }],
    lowLabel: 'Leukopenia',
    lowDescription: 'May indicate a bone marrow disorder, autoimmune condition, or severe infection.',
    highDescription: 'Often indicates infection, inflammation, severe stress, or leukemia.',
  },
  {
    name: 'Glucose (Fasting)',
    category: 'METABOLIC PANEL',
    Icon: Droplets,
    color: '#42A5F5',
    description:
      "A type of sugar usually found in the blood and is the main source of energy for the body's cells. Fasting glucose is measured after not eating for at least 8 hours.",
    normalRanges: [{ label: 'Normal Range', value: '70 - 99 mg/dL' }],
    lowLabel: 'Hypoglycemia',
    lowDescription: 'Shakiness, sweating, confusion, and anxiety. Needs quick sugar intake.',
    highDescription: 'Hyperglycemia. Above 126 mg/dL on two tests indicates diabetes.',
  },
  {
    name: 'TSH (Thyroid Stimulating Hormone)',
    category: 'THYROID PANEL',
    Icon: Activity,
    color: '#F06292',
    description:
      'A hormone produced by the pituitary gland that regulates the production of hormones by the thyroid gland. It is a first-line test to check for thyroid imbalances.',
    normalRanges: [{ label: 'Normal Range', value: '0.4 to 4.0 mIU/L' }],
    lowLabel: 'Hyperthyroidism',
    lowDescription: 'Overactive thyroid. Symptoms: weight loss, rapid heart rate.',
    highDescription: 'Hypothyroidism. Underactive thyroid. Symptoms: fatigue, weight gain, cold sensitivity.',
  },
  {
    name: 'Cholesterol (Total)',
    category: 'LIPID PANEL',
    Icon: HeartPulse,
    color: '#EF5350',
    description:
      'The total amount of cholesterol in your blood. High levels can increase the risk of heart disease.',
    normalRanges: [{ label: 'Desirable Range', value: 'Less than 200 mg/dL' }],
    lowLabel: 'Very Low',
    lowDescription: 'May be due to malnutrition, liver disease, or hyperthyroidism.',
    highDescription: 'High levels (over 240) increase risk for heart disease.',
  },
  {
    name: 'Creatinine',
    category: 'KIDNEY FUNCTION',
    Icon: Waves,
    color: '#5C6BC0',
    description:
      "A waste product produced by muscles from the breakdown of creatine. The kidneys filter it from the blood. It's a key marker of kidney health.",
    normalRanges: [
      { label: 'Males', value: '0.74 - 1.35 mg/dL' },
      { label: 'Females', value: '0.59 - 1.04 mg/dL' },
    ],
    lowLabel: 'Low',
    lowDescription: 'May indicate low muscle mass or severe liver disease.',
    highDescription: 'May indicate impaired kidney function, dehydration, or a urinary tract blockage.',
  },
  {
    name: 'Platelets',
    category: 'HEMATOLOGY',
    Icon: Sparkles,
    color: '#455A64',
    description:
      'Tiny blood cells that help your body form clots to stop bleeding. If a blood vessel gets damaged, it sends a signal to platelets to bind together.',
    normalRanges: [{ label: 'Normal Range', value: '150,000 - 450,000 /mcL' }],
    lowLabel: 'Thrombocytopenia',
    lowDescription: 'Risk of excessive bleeding and easy bruising. May be due to viral infections.',
    highDescription: 'Thrombocytosis. Risk of blood clots which can lead to stroke or heart attack.',
  },
  {
    name: 'ALT (Alanine Transaminase)',
    category: 'LIVER FUNCTION',
    Icon: FlaskConical,
    color: '#66BB6A',
    description:
      "An enzyme found mostly in the liver. When liver cells are damaged, they release ALT into the bloodstream. It's a specific indicator of liver health.",
    normalRanges: [{ label: 'Normal Range', value: '7 to 55 units/L' }],
    lowLabel: 'Normal',
    lowDescription: 'Low levels are normal and usually not a cause for concern.',
    highDescription: 'Elevated levels may indicate liver damage or disease such as hepatitis or cirrhosis.',
  },
  {
    name: 'Sodium (Na+)',
    category: 'ELECTROLYTES',
    Icon: CircleDot,
    color: '#26C6DA',
    description:
      'An electrolyte that helps maintain fluid balance and supports nerve and muscle function.',
    normalRanges: [{ label: 'Normal Range', value: '135 - 145 mEq/L' }],
    lowLabel: 'Hyponatremia',
    lowDescription: 'Confusion, lethargy, or muscle cramps. Often due to excessive fluid loss.',
    highDescription: 'Hypernatremia. Extreme thirst, confusion, or muscle twitching. Usually due to dehydration.',
  },
  {
    name: 'Potassium (K+)',
    category: 'ELECTROLYTES',
    Icon: Zap,
    color: '#FFA726',
    description:
      'Critical for nerve and muscle cell functioning, particularly the heart muscle. The body tightly regulates potassium levels.',
    normalRanges: [{ label: 'Normal Range', value: '3.6 - 5.2 mmol/L' }],
    lowLabel: 'Hypokalemia',
    lowDescription: 'Weakness, fatigue, muscle cramps, and abnormal heart rhythms.',
    highDescription: 'Hyperkalemia. Potentially dangerous as it can cause irregular heartbeats.',
  },
]

function LabTermCard({ term }: { term: LabTerm }) {
  const [open, setOpen] = useState(false)
  const Icon = term.Icon
  return (
    <div className="rounded-[24px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full p-4 flex items-center gap-4 text-left"
      >
        <div
          className="w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0"
          style={{ backgroundColor: `${term.color}1A`, color: term.color }}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[17px] text-[#1A1C1E]">{term.name}</p>
          <p className="text-[12px] text-gray-500">{term.category}</p>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
        )}
      </button>

      {open && (
        <div className="px-4 pb-5 space-y-4">
          <p className="text-[14px] text-gray-500 leading-[20px]">{term.description}</p>
          <div className="rounded-[16px] bg-[#F1F8E9] border border-[#4CAF50]/20 p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#4CAF50] shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-[12px] font-bold text-[#2E7D32]">NORMAL RANGE</p>
              {term.normalRanges.map((r) => (
                <div key={r.label} className="flex justify-between gap-3 pt-1 text-[14px]">
                  <span className="text-gray-500">{r.label}</span>
                  <span className="font-bold text-[#1A1C1E]">{r.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-[16px] bg-[#FFEBEE] p-3">
              <p className="text-[11px] font-bold text-[#C62828]">LOW ({term.lowLabel})</p>
              <p className="mt-1 text-[12px] text-gray-500 leading-[16px]">{term.lowDescription}</p>
            </div>
            <div className="rounded-[16px] bg-[#FFF3E0] p-3">
              <p className="text-[11px] font-bold text-[#EF6C00]">HIGH</p>
              <p className="mt-1 text-[12px] text-gray-500 leading-[16px]">{term.highDescription}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function LabTermsGuideView() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-10">
      <header className="px-4 sm:px-8 py-4 flex items-center gap-3 bg-white border-b border-slate-100">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#1A1C1E]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[20px] font-bold text-[#1A1C1E]">Lab Terms Guide</h1>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 pt-4 space-y-4">
        <div className="rounded-[16px] bg-[#EDE7F6] p-4 flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
            <Lightbulb className="w-4 h-4 text-[#8E6CEF]" />
          </div>
          <div>
            <p className="text-[16px] font-bold text-[#6A1B9A]">Reference Ranges Vary</p>
            <p className="text-[13px] text-gray-500 leading-[18px]">
              Lab results can vary slightly depending on the lab processing your sample. Always
              check the range on your specific report.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-3 items-start">
          {labTerms.map((term) => (
            <LabTermCard key={term.name} term={term} />
          ))}
        </div>

        <p className="text-[12px] text-gray-500 p-4 leading-[16px]">
          Disclaimer: This guide is for informational purposes only and is not medical advice.
          Consult your doctor for interpretation of your specific results.
        </p>
      </main>
    </div>
  )
}
