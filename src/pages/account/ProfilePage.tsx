import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Droplet,
  Loader2,
  LogOut,
  Pencil,
  Phone,
  Scale,
  Settings,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { profileService } from '../../services'
import type { EmergencyContact } from '../../types/api'
import { resolveProfileImageUrl } from '../../utils/media'

export function ProfilePage() {
  const navigate = useNavigate()
  const { user, profile, isLoadingProfile, refreshProfile, signOut } = useAuth()
  const [emergency, setEmergency] = useState<EmergencyContact | null>(null)
  const email = user?.email ?? ''

  useEffect(() => {
    void refreshProfile()
    if (!email) return
    void profileService.getEmergencyContact(email).then((res) => {
      if (res.status) setEmergency(res.data ?? null)
    })
  }, [email, refreshProfile])

  const imageUrl = resolveProfileImageUrl(profile?.profile_image) ?? '/drawables/profile.png'
  const conditions =
    profile?.health_conditions
      ?.split(',')
      .map((s) => s.trim())
      .filter(Boolean) ?? []

  const handleLogout = async () => {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[#F3F6F9] flex flex-col pb-10">
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between bg-white border-b border-slate-200/60">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="p-2 rounded-full hover:bg-slate-100 text-[#1A1C1E]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[20px] font-bold text-[#1A1C1E]">Elder Profile</h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/settings')}
          aria-label="Settings"
          className="p-2 rounded-full hover:bg-slate-100 text-[#1A1C1E] flex items-center gap-2"
        >
          <Settings className="w-5 h-5" />
          <span className="hidden sm:inline text-[14px] font-medium">Settings</span>
        </button>
      </header>

      {isLoadingProfile && !profile ? (
        <div className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#6A4CFF]" />
        </div>
      ) : (
        <div className="max-w-5xl w-full mx-auto px-5 sm:px-8 pt-8 grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Identity Card */}
          <div className="lg:col-span-5 rounded-[28px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-7 flex flex-col items-center text-center">
            <div className="relative">
              <img
                src={imageUrl}
                alt="Profile"
                onError={(e) => {
                  e.currentTarget.src = '/drawables/profile.png'
                }}
                className="w-[170px] h-[126px] rounded-[60px] object-cover shadow-[0_12px_24px_rgba(0,0,0,0.14)] bg-white"
              />
              <button
                type="button"
                onClick={() => navigate('/profile/edit')}
                aria-label="Edit profile"
                className="absolute -bottom-2 -right-2 w-[42px] h-[42px] rounded-full bg-white shadow-[0_6px_14px_rgba(0,0,0,0.16)] flex items-center justify-center text-[#1A1C1E] hover:bg-[#F3E9FF]"
              >
                <Pencil className="w-5 h-5" />
              </button>
            </div>

            <h2 className="mt-6 text-[24px] font-bold text-[#1A1C1E]">
              {profile?.full_name || user?.name || 'Unknown'}
            </h2>
            <p className="text-[14px] text-gray-500 mt-0.5">{profile?.age ?? 0} Years Old</p>
            <p className="text-[13px] text-gray-500 mt-1">{profile?.email || user?.email}</p>

            <button
              type="button"
              onClick={() => navigate('/profile/edit')}
              className="w-full mt-7 h-[52px] rounded-full bg-[#6650A4] hover:bg-[#564191] text-white font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Pencil className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="mt-4 inline-flex items-center gap-1.5 text-red-600 font-bold py-2 hover:underline"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>

          {/* Right Health & Emergency Info */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-[24px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.06)] p-6 space-y-2">
                <Droplet className="w-6 h-6 text-red-600 fill-red-600" />
                <p className="text-[14px] text-gray-500">Blood Group</p>
                <p className="text-[20px] font-bold text-[#1A1C1E]">
                  {profile?.blood_group || 'N/A'}
                </p>
              </div>
              <div className="rounded-[24px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.06)] p-6 space-y-2">
                <Scale className="w-6 h-6 text-[#3F51B5]" />
                <p className="text-[14px] text-gray-500">Weight</p>
                <p className="text-[20px] font-bold text-[#1A1C1E]">
                  {profile?.weight_kg ?? 0} kg
                </p>
              </div>
            </div>

            <div className="rounded-[24px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.06)] p-6 space-y-4">
              <h3 className="text-[18px] font-bold text-[#1A1C1E]">Medical Conditions</h3>
              <div className="flex flex-wrap gap-2.5">
                {conditions.length === 0 ? (
                  <p className="text-[14px] text-gray-500">No medical conditions recorded</p>
                ) : (
                  conditions.map((cond) => (
                    <div
                      key={cond}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3F6F9] text-[14px] font-medium text-[#1A1C1E]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          fill="#FF0000"
                          d="M12,21.35l-1.45,-1.32C5.4,15.36 2,12.28 2,8.5 2,5.42 4.42,3 7.5,3c1.74,0 3.41,0.81 4.5,2.09C13.09,3.81 14.76,3 16.5,3 19.58,3 22,5.42 22,8.5c0,3.78 -3.4,6.86 -8.55,11.54L12,21.35z"
                        />
                      </svg>
                      <span>{cond}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-[24px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.06)] p-6 space-y-4">
              <h3 className="text-[18px] font-bold text-[#1A1C1E]">Emergency Contact</h3>
              {emergency ? (
                <div className="rounded-[18px] bg-[#F8FAFC] p-4 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[16px] text-[#1A1C1E]">
                      {emergency.contact_name || 'N/A'}
                    </p>
                    <p className="text-[13px] text-gray-500">{emergency.relationship || 'N/A'}</p>
                    <p className="text-[14px] font-medium text-[#2E2E5D] mt-0.5">
                      {emergency.contact_phone || 'N/A'}
                    </p>
                  </div>
                  <a
                    href={`tel:${(emergency.contact_phone ?? '').replace(/[^0-9+]/g, '')}`}
                    aria-label="Call emergency contact"
                    className="w-11 h-11 rounded-full bg-[#E8DEF8] text-[#6A4CFF] flex items-center justify-center hover:bg-[#6A4CFF] hover:text-white transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                  </a>
                </div>
              ) : (
                <p className="text-[14px] text-gray-500">No emergency contact added</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
