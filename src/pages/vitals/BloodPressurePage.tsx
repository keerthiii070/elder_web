import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Heart,
  Loader2,
} from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, vitalsService } from '../../services'

export function BloodPressurePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [systolic, setSystolic] = useState('120')
  const [diastolic, setDiastolic] = useState('80')
  const [pulse, setPulse] = useState('72')
  const [editingField, setEditingField] = useState<'Systolic' | 'Diastolic' | 'Heart Rate' | null>(null)
  const [tempVal, setTempVal] = useState('')
  const [saving, setSaving] = useState(false)

  const now = new Date()
  const dateText = now.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  const timeText = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })

  const openEditor = (field: 'Systolic' | 'Diastolic' | 'Heart Rate', val: string) => {
    setEditingField(field)
    setTempVal(val)
  }

  const confirmEdit = () => {
    if (editingField === 'Systolic') setSystolic(tempVal || systolic)
    if (editingField === 'Diastolic') setDiastolic(tempVal || diastolic)
    if (editingField === 'Heart Rate') setPulse(tempVal || pulse)
    setEditingField(null)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await vitalsService.addBloodPressure({
        email,
        systolic: Number(systolic) || 120,
        diastolic: Number(diastolic) || 80,
        pulse: Number(pulse) || 72,
      })
      if (!res.status) {
        showToast({ type: 'error', title: res.message || 'Invalid input data' })
        return
      }
      showToast({ type: 'success', title: 'Blood pressure saved' })
      navigate('/vitals/blood-pressure/history')
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="min-h-screen px-6 sm:px-10 py-6"
      style={{ background: 'linear-gradient(180deg, #E3DFFF 0%, #F3E7FF 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Back"
              className="w-12 h-12 rounded-[16px] bg-white/50 hover:bg-white flex items-center justify-center text-[#4527A0]"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-[24px] font-bold text-[#2E2E5D]">Add Reading</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/vitals/blood-pressure/history')}
              className="h-10 px-4 rounded-[14px] bg-white/70 hover:bg-white text-[#2E2E5D] text-[14px] font-bold"
            >
              History
            </button>
            <button
              type="button"
              onClick={() => navigate('/vitals/blood-pressure/trends')}
              className="h-10 px-4 rounded-[14px] bg-white/70 hover:bg-white text-[#2E2E5D] text-[14px] font-bold"
            >
              Trends
            </button>
          </div>
        </header>

        <div className="rounded-[20px] bg-white/60 p-4 flex flex-wrap items-center justify-center gap-4 text-[16px] font-bold text-[#2E2E5D]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-5 h-5 text-[#6A4CFF]" />
            Today, {dateText}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-5 h-5 text-[#6A4CFF]" />
            {timeText}
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <ReadingCard
            label="Systolic (Top)"
            value={systolic}
            unit="mmHg"
            icon={<ChevronUp className="w-8 h-8 text-[#D1C4E9]" />}
            onClick={() => openEditor('Systolic', systolic)}
          />
          <ReadingCard
            label="Diastolic (Bottom)"
            value={diastolic}
            unit="mmHg"
            icon={<ChevronDown className="w-8 h-8 text-[#D1C4E9]" />}
            onClick={() => openEditor('Diastolic', diastolic)}
          />
          <ReadingCard
            label="Heart Rate"
            value={pulse}
            unit="BPM"
            icon={<Heart className="w-8 h-8 text-[#FF8A80] fill-[#FF8A80]" />}
            onClick={() => openEditor('Heart Rate', pulse)}
          />
        </div>

        <p className="text-center text-[13px] text-[#6E7191] px-4">
          Tap numbers to edit. Ensure you are sitting comfortably before measuring.
        </p>

        <div className="flex justify-center">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="w-full sm:w-auto sm:min-w-[320px] h-[64px] px-10 rounded-[24px] bg-[#6A4CFF] hover:bg-[#5B3EEB] text-white text-[20px] font-bold flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-6 h-6" />}
            Save Reading
          </button>
        </div>
      </div>

      {editingField && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6">
          <div className="w-full max-w-xs rounded-[24px] bg-white p-6 space-y-4">
            <h2 className="text-[18px] font-bold text-[#2E2E5D]">Edit {editingField}</h2>
            <input
              type="number"
              autoFocus
              value={tempVal}
              onChange={(e) => setTempVal(e.target.value)}
              className="w-full h-12 px-4 rounded-[12px] border border-gray-300 text-[22px] font-bold text-center"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingField(null)}
                className="text-gray-500 font-semibold"
              >
                Cancel
              </button>
              <button type="button" onClick={confirmEdit} className="text-[#6A4CFF] font-bold">
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ReadingCard({
  label,
  value,
  unit,
  icon,
  onClick,
}: {
  label: string
  value: string
  unit: string
  icon: ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-[32px] bg-white p-6 text-left hover:shadow-md transition-shadow space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[18px] font-bold text-[#2E2E5D]">{label}</span>
        <span className="text-[14px] font-medium text-[#9E8EFF]">{unit}</span>
      </div>
      <div className="flex items-center gap-4">
        {icon}
        <span className="text-[48px] font-bold text-[#E0D7FF] leading-none tabular-nums">
          {value}
        </span>
      </div>
    </button>
  )
}
