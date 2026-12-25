import { useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Calendar, Heart, Hospital, Loader2, Ruler, Scale, User } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, profileService } from '../../services'

interface OnboardingState {
  email?: string
  fullName?: string
  age?: string
}

export function PersonalizePage() {
  const { user, refreshProfile } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as OnboardingState | null) ?? null

  const email = state?.email || user?.email || ''
  const [fullName, setFullName] = useState(state?.fullName || user?.name || '')
  const [age, setAge] = useState(state?.age || '')
  const [conditions, setConditions] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleContinue = async () => {
    setLoading(true)
    setMessage('')
    try {
      const res = await profileService.savePersonalizeProfile({
        email,
        full_name: fullName,
        age: Number(age) || 0,
        conditions,
        blood_group: bloodGroup,
        weight_kg: Number(weight) || 0,
        height_cm: Number(height) || 0,
      })
      if (!res.status) {
        setMessage(res.message || res.error || 'Could not save profile')
        return
      }
      await refreshProfile()
      navigate('/emergency-contact', { replace: true, state: { email } })
    } catch (err) {
      setMessage(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#F2F6FF] p-4 sm:p-8 lg:p-12 flex items-center justify-center">
      <div className="w-full max-w-6xl grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left Header Visual */}
        <div className="lg:col-span-5 space-y-4">
          <img
            src="/drawables/personalize_header.png"
            alt="Personalize header"
            className="w-full h-[220px] lg:h-[300px] object-cover rounded-[28px] shadow-md"
          />
          <div className="bg-white rounded-[24px] shadow-[0_6px_18px_rgba(0,0,0,0.08)] p-6">
            <h1 className="text-[26px] font-bold text-[#1A1C1E]">Let&apos;s get to know you</h1>
            <p className="text-[14px] text-gray-500 mt-1">
              Help us personalize your ElderEase experience
            </p>
            <p className="mt-3 text-right text-[12px] font-semibold text-[#6A4CFF]">Step 1 / 3</p>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-white rounded-[28px] shadow-[0_6px_18px_rgba(0,0,0,0.08)] p-6 sm:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FieldRow label="Full Name" placeholder="Full name" value={fullName} onChange={setFullName} icon={<User className="w-5 h-5" />} />
            <FieldRow label="Age" placeholder="Age" value={age} onChange={setAge} icon={<Calendar className="w-5 h-5" />} />
          </div>
          <FieldRow label="Health Conditions (optional)" placeholder="Conditions" value={conditions} onChange={setConditions} icon={<Heart className="w-5 h-5" />} />
          <FieldRow label="Blood Group" placeholder="Blood group" value={bloodGroup} onChange={setBloodGroup} icon={<Hospital className="w-5 h-5" />} />
          <div className="grid sm:grid-cols-2 gap-4">
            <FieldRow label="Weight (kg)" placeholder="Weight" value={weight} onChange={setWeight} icon={<Scale className="w-5 h-5" />} />
            <FieldRow label="Height (cm)" placeholder="Height" value={height} onChange={setHeight} icon={<Ruler className="w-5 h-5" />} />
          </div>

          {loading && (
            <div className="flex justify-center pt-2">
              <Loader2 className="w-7 h-7 animate-spin text-[#6A4CFF]" />
            </div>
          )}
          {message && <p className="text-red-600 text-[14px]">{message}</p>}

          <button
            type="button"
            onClick={() => void handleContinue()}
            disabled={loading}
            className="w-full h-[56px] rounded-[28px] bg-[#6A4CFF] text-white text-[18px] font-bold mt-2"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  )
}

function FieldRow({
  label,
  placeholder,
  value,
  onChange,
  icon,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (val: string) => void
  icon: ReactNode
}) {
  return (
    <div>
      <label className="block text-[14px] font-semibold text-[#1A1C1E] mb-1.5">{label}</label>
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-gray-600">{icon}</span>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-[52px] pl-11 pr-3 rounded-[18px] border border-gray-400 focus:border-2 focus:border-[#6A4CFF] focus:outline-none text-[15px] bg-white"
        />
      </div>
    </div>
  )
}
