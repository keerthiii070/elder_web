import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, Minus, Plus } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, vitalsService } from '../../services'

export function BmiCalculatorPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [gender, setGender] = useState<'Male' | 'Female'>('Male')
  const [height, setHeight] = useState(165)
  const [age, setAge] = useState(68)
  const [weight, setWeight] = useState(72)
  const [saving, setSaving] = useState(false)

  const handleCalculate = async () => {
    setSaving(true)
    try {
      const res = await vitalsService.addBmi({
        email,
        gender,
        age,
        height_cm: height,
        weight_kg: weight,
      })
      if (!res.status) {
        showToast({ type: 'error', title: res.message || 'Invalid input' })
        return
      }
      navigate('/vitals/bmi/result', {
        state: { bmi: res.bmi, category: res.category, age: res.age },
      })
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="min-h-screen px-5 sm:px-8 lg:px-10 py-6"
      style={{ background: 'linear-gradient(180deg, #8E76FF 0%, #6A4CFF 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-11 h-11 rounded-[16px] bg-white/20 hover:bg-white/30 flex items-center justify-center text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[24px] sm:text-[28px] font-bold text-white">User Information</h1>
        </header>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[13px] font-bold text-white/80 tracking-wider">GENDER</p>
            <div className="grid grid-cols-2 gap-4">
              {(['Male', 'Female'] as const).map((g) => {
                const active = gender === g
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`h-[140px] rounded-[28px] flex flex-col items-center justify-center gap-2 transition-all border-2 ${
                      active
                        ? 'bg-white text-[#6A4CFF] border-white shadow-lg'
                        : 'bg-white/15 text-white border-white/25 hover:bg-white/25'
                    }`}
                  >
                    <span className="text-[42px] leading-none">{g === 'Male' ? '♂' : '♀'}</span>
                    <span className="text-[16px] font-bold">{g}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-[32px] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-bold text-gray-500">HEIGHT</span>
                <div className="flex items-baseline">
                  <span className="text-[40px] font-bold text-[#6A4CFF] tabular-nums">{height}</span>
                  <span className="text-[16px] font-bold text-gray-500 ml-1">CM</span>
                </div>
              </div>
              <input
                type="range"
                min={100}
                max={220}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full accent-[#6A4CFF]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <StepperCard label="AGE" value={age} onDec={() => setAge((v) => Math.max(1, v - 1))} onInc={() => setAge((v) => Math.min(120, v + 1))} />
              <StepperCard label="WEIGHT (KG)" value={weight} onDec={() => setWeight((v) => Math.max(20, v - 1))} onInc={() => setWeight((v) => Math.min(250, v + 1))} />
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleCalculate()}
            className="w-full sm:w-auto sm:min-w-[300px] h-[58px] px-10 rounded-[29px] bg-white text-[#6A4CFF] text-[18px] font-extrabold shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {saving && <Loader2 className="w-5 h-5 animate-spin" />}
            Calculate BMI
          </button>
        </div>
      </div>
    </div>
  )
}

function StepperCard({
  label,
  value,
  onDec,
  onInc,
}: {
  label: string
  value: number
  onDec: () => void
  onInc: () => void
}) {
  return (
    <div className="rounded-[28px] bg-white p-6 flex flex-col items-center gap-3">
      <span className="text-[12px] font-bold text-gray-500">{label}</span>
      <span className="text-[40px] font-bold text-[#2E2E5D] tabular-nums leading-none">
        {value}
      </span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onDec}
          className="w-10 h-10 rounded-full bg-[#F3EFFF] text-[#6A4CFF] flex items-center justify-center"
        >
          <Minus className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={onInc}
          className="w-10 h-10 rounded-full bg-[#6A4CFF] text-white flex items-center justify-center"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
