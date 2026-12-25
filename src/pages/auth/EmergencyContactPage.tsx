import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AlertTriangle, Loader2 } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, profileService } from '../../services'

interface ContactState {
  email?: string
}

export function EmergencyContactPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as ContactState | null) ?? null

  const emailArg = state?.email || user?.email || ''
  const [contactName, setContactName] = useState('')
  const [relationship, setRelationship] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactAge, setContactAge] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleContinue = async () => {
    if (
      !contactName.trim() ||
      !relationship.trim() ||
      !contactPhone.trim() ||
      !contactEmail.trim() ||
      !contactAge.trim()
    ) {
      setMessage('Please fill all required fields')
      return
    }
    setLoading(true)
    setMessage('')
    try {
      const res = await profileService.saveEmergencyContact({
        user_email: emailArg,
        contact_name: contactName.trim(),
        relationship: relationship.trim(),
        contact_phone: contactPhone.trim(),
        contact_email: contactEmail.trim(),
        contact_age: Number(contactAge) || 0,
      })
      if (!res.status) {
        setMessage(res.message || 'Database error')
        return
      }
      navigate('/emergency', { replace: true })
    } catch (err) {
      setMessage(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#F4EEFF] p-4 sm:p-8 lg:p-12 flex items-center justify-center">
      <div className="w-full max-w-5xl grid lg:grid-cols-12 gap-8 items-center">
        {/* Left Step & Illustration */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-start gap-3">
            <img
              src="/drawables/grandpaicon.png"
              alt="Elder avatar"
              className="w-[60px] h-[60px] rounded-full object-cover shrink-0"
            />
            <div className="bg-white rounded-[20px] p-4 shadow-sm">
              <p className="text-[14px] font-bold text-[#1A1C1E]">
                Great! You’ve completed 66% (Step 2/3).
              </p>
              <p className="text-[14px] text-[#1A1C1E]">Just a few more details!</p>
            </div>
          </div>

          <p className="text-[15px] font-semibold text-[#4A3F8C]">
            Step 2 of 3 • Emergency Contact
          </p>

          <div className="flex items-center max-w-xs">
            <StepCircle num="1" active={false} />
            <div className="flex-1 h-[5px] bg-[#DEB7FF] rounded-full" />
            <StepCircle num="2" active />
            <div className="flex-1 h-[5px] bg-[#E6DDF8] rounded-full" />
            <StepCircle num="3" active={false} />
          </div>

          <img
            src="/drawables/grandpa.png"
            alt="Emergency contact illustration"
            className="w-full h-[200px] lg:h-[260px] object-contain"
          />
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-white rounded-[28px] shadow-[0_8px_24px_rgba(0,0,0,0.09)] p-6 sm:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <LabeledField label="Contact Name*" placeholder="Sarah" value={contactName} onChange={setContactName} />
            <LabeledField label="Relationship*" placeholder="Daughter" value={relationship} onChange={setRelationship} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <LabeledField label="Phone*" placeholder="9999999999" value={contactPhone} onChange={setContactPhone} />
            <LabeledField label="Age*" placeholder="32" value={contactAge} onChange={setContactAge} />
          </div>
          <LabeledField label="Email*" placeholder="sarah@gmail.com" value={contactEmail} onChange={setContactEmail} />

          <div className="flex items-center gap-2 pt-1 text-[14px] text-[#1A1C1E]">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <span>This contact will be notified during SOS.</span>
          </div>

          {loading && <Loader2 className="w-6 h-6 animate-spin text-[#6A4CFF]" />}
          {message && <p className="text-[14px] text-red-600">{message}</p>}

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="h-[52px] rounded-full bg-[#BDA7FF] text-white font-medium"
            >
              ← Back
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void handleContinue()}
              className="h-[52px] rounded-full bg-[#6A4CFF] text-white font-medium disabled:opacity-70"
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StepCircle({ num, active }: { num: string; active: boolean }) {
  return (
    <div
      className={`w-[38px] h-[38px] rounded-full flex items-center justify-center font-bold ${
        active ? 'bg-[#B47CFF] text-white' : 'bg-[#E5D6FF] text-[#7A69A3]'
      }`}
    >
      {num}
    </div>
  )
}

function LabeledField({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (val: string) => void
}) {
  return (
    <div>
      <label className="block text-[14px] font-semibold text-[#1A1C1E] mb-1.5">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-[50px] px-4 rounded-[16px] border border-gray-400 focus:border-2 focus:border-[#6A4CFF] focus:outline-none text-[15px]"
      />
    </div>
  )
}
