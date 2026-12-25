import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, Loader2, MinusCircle, PlusCircle, Save } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, hydrationService, profileService } from '../../services'
import { resolveProfileImageUrl } from '../../utils/media'

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export function EditProfilePage() {
  const navigate = useNavigate()
  const { user, profile, refreshProfile, syncUserName } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [fullName, setFullName] = useState('')
  const [age, setAge] = useState('')
  const [phone, setPhone] = useState('')
  const [weight, setWeight] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')
  const [conditions, setConditions] = useState('')
  const [loadedOnce, setLoadedOnce] = useState(false)

  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)

  const [contactName, setContactName] = useState('')
  const [relationship, setRelationship] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactAge, setContactAge] = useState('')

  const [dailyTarget, setDailyTarget] = useState(2000)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    void refreshProfile()
    if (!email) return
    void profileService.getEmergencyContact(email).then((res) => {
      if (res.status && res.data) {
        setContactName(res.data.contact_name ?? '')
        setRelationship(res.data.relationship ?? '')
        setContactPhone(res.data.contact_phone ?? '')
        setContactEmail(res.data.contact_email ?? '')
        setContactAge(res.data.contact_age ? String(res.data.contact_age) : '')
      }
    })
    void hydrationService.getWaterToday(email).then((res) => {
      if (res.status && res.dailyTarget) setDailyTarget(res.dailyTarget)
    })
  }, [email, refreshProfile])

  useEffect(() => {
    if (loadedOnce || !profile) return
    setFullName(profile.full_name ?? '')
    setAge(profile.age ? String(profile.age) : '')
    setPhone(profile.phone ?? '')
    setWeight(profile.weight_kg ? String(profile.weight_kg) : '')
    setBloodGroup(profile.blood_group ?? '')
    setConditions(profile.health_conditions ?? '')
    setPhotoPreview(resolveProfileImageUrl(profile.profile_image))
    setLoadedOnce(true)
  }, [profile, loadedOnce])

  useEffect(() => {
    return () => {
      if (photoPreview?.startsWith('blob:')) URL.revokeObjectURL(photoPreview)
    }
  }, [photoPreview])

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  const updateGoal = async (next: number) => {
    const clamped = Math.max(500, Math.min(5000, next))
    setDailyTarget(clamped)
    try {
      await hydrationService.setDailyWaterGoal(email, clamped)
    } catch {
      // handled on save
    }
  }

  const handleSave = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const pRes = await profileService.updateElderProfile({
        email,
        full_name: fullName.trim(),
        age: age ? Number(age) : undefined,
        weight_kg: weight ? Number(weight) : undefined,
        phone: phone.trim(),
        blood_group: bloodGroup,
        health_conditions: conditions.trim(),
        profile_image: photoFile,
      })
      if (!pRes.status) {
        showToast({ type: 'error', title: pRes.message || 'Profile update failed' })
        return
      }
      if (contactName.trim() || contactPhone.trim()) {
        await profileService.updateEmergencyContact({
          email,
          contact_name: contactName.trim(),
          relationship: relationship.trim(),
          contact_phone: contactPhone.trim(),
          contact_email: contactEmail.trim(),
          contact_age: Number(contactAge) || 0,
        })
      }
      if (fullName.trim()) syncUserName(fullName.trim())
      await refreshProfile()
      showToast({ type: 'success', title: 'Changes saved' })
      navigate(-1)
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] pb-12">
      <header className="h-16 px-4 sm:px-8 flex items-center gap-3 bg-white border-b border-slate-200/70">
        <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="p-2 rounded-full hover:bg-slate-100">
          <ArrowLeft className="w-5 h-5 text-[#1A1C1E]" />
        </button>
        <h1 className="text-[20px] font-bold text-[#1A1C1E]">Edit Elder Profile</h1>
      </header>

      <form onSubmit={handleSave} className="max-w-5xl mx-auto p-5 sm:p-8 space-y-6">
        <div className="flex justify-center lg:justify-start">
          <div className="relative">
            <img
              src={photoPreview ?? '/drawables/profile.png'}
              alt="Profile preview"
              onError={(e) => {
                e.currentTarget.src = '/drawables/profile.png'
              }}
              className="w-[128px] h-[128px] rounded-full object-cover bg-white shadow-md"
            />
            <label className="absolute bottom-1 right-1 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center cursor-pointer hover:bg-[#F3E9FF]">
              <Camera className="w-5 h-5 text-[#1A1C1E]" />
              <input type="file" accept="image/*" className="sr-only" onChange={handleFile} />
            </label>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-6">
            <section className="space-y-3">
              <h2 className="text-[18px] font-bold text-[#1A1C1E]">Personal Information</h2>
              <div className="rounded-[24px] bg-white p-5 sm:p-6 space-y-4 shadow-xs">
                <EditInput label="Full Name" value={fullName} onChange={setFullName} />
                <div className="grid grid-cols-2 gap-4">
                  <EditInput label="Age" value={age} onChange={setAge} suffix="years" />
                  <EditInput label="Weight" value={weight} onChange={setWeight} suffix="kg" />
                </div>
                <EditInput label="Phone Number" value={phone} onChange={setPhone} />
                <div>
                  <label className="block text-[12px] text-gray-500 mb-1">Blood Group</label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full h-[50px] px-3 rounded-[12px] border border-gray-400 bg-white text-[15px]"
                  >
                    <option value="">Select</option>
                    {bloodGroups.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-[18px] font-bold text-[#1A1C1E]">Medical Conditions</h2>
              <div className="rounded-[24px] bg-white p-5 shadow-xs">
                <label className="block text-[12px] text-gray-500 mb-1">
                  Medical Conditions (comma separated)
                </label>
                <textarea
                  rows={3}
                  value={conditions}
                  onChange={(e) => setConditions(e.target.value)}
                  className="w-full p-3 rounded-[12px] border border-gray-400 text-[15px]"
                />
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="space-y-3">
              <h2 className="text-[18px] font-bold text-[#1A1C1E]">Emergency Contact</h2>
              <div className="rounded-[24px] bg-white p-5 sm:p-6 space-y-4 shadow-xs">
                <EditInput label="Contact Name" value={contactName} onChange={setContactName} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <EditInput label="Relationship" value={relationship} onChange={setRelationship} />
                  <EditInput label="Age" value={contactAge} onChange={setContactAge} />
                </div>
                <EditInput label="Phone Number" value={contactPhone} onChange={setContactPhone} />
                <EditInput label="Email" value={contactEmail} onChange={setContactEmail} />
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-[18px] font-bold text-[#1A1C1E]">Daily Water Goal</h2>
              <div className="rounded-[24px] bg-white p-5 sm:p-6 space-y-3 shadow-xs">
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => void updateGoal(dailyTarget - 100)}
                    aria-label="Decrease goal"
                  >
                    <MinusCircle className="w-7 h-7 text-[#1A1C1E]" />
                  </button>
                  <span className="text-[24px] font-bold tabular-nums text-[#1A1C1E]">
                    {dailyTarget} ml
                  </span>
                  <button
                    type="button"
                    onClick={() => void updateGoal(dailyTarget + 100)}
                    aria-label="Increase goal"
                  >
                    <PlusCircle className="w-7 h-7 text-[#1A1C1E]" />
                  </button>
                </div>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={dailyTarget}
                  onChange={(e) => setDailyTarget(Number(e.target.value))}
                  onMouseUp={() => void updateGoal(dailyTarget)}
                  onTouchEnd={() => void updateGoal(dailyTarget)}
                  className="w-full accent-[#6650A4]"
                />
                <p className="text-center text-[12px] text-gray-500">Maximum limit: 5000 ml</p>
              </div>
            </section>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto sm:min-w-[240px] px-8 h-[56px] rounded-full bg-[#6650A4] hover:bg-[#564191] text-white font-bold flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  )
}

function EditInput({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string
  value: string
  onChange: (val: string) => void
  suffix?: string
}) {
  return (
    <div>
      <label className="block text-[12px] text-gray-500 mb-1">{label}</label>
      <div className="relative flex items-center">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-[50px] px-3 rounded-[12px] border border-gray-400 focus:border-[#6650A4] focus:outline-none text-[15px]"
        />
        {suffix && <span className="absolute right-3 text-[13px] text-gray-500">{suffix}</span>}
      </div>
    </div>
  )
}
