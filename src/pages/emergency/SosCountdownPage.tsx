import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { profileService, wellnessService } from '../../services'

export function SosCountdownPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [countDown, setCountDown] = useState(5)
  const [cancelled, setCancelled] = useState(false)
  const triggeredRef = useRef(false)

  useEffect(() => {
    if (cancelled || countDown <= 0) return
    const timer = window.setTimeout(() => setCountDown((c) => c - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [countDown, cancelled])

  useEffect(() => {
    if (countDown !== 0 || cancelled || triggeredRef.current) return
    triggeredRef.current = true

    const fire = async () => {
      showToast({ type: 'warning', title: 'Countdown finished! Calling now...' })
      try {
        const res = await profileService.getEmergencyContact(email)
        const phone = res.data?.contact_phone?.replace(/[^0-9+]/g, '') || '112'
        await wellnessService.logEmergencyTrigger(email, null, null).catch(() => undefined)
        window.location.href = `tel:${phone}`
      } finally {
        window.setTimeout(() => navigate(-1), 2500)
      }
    }
    void fire()
  }, [countDown, cancelled, email, navigate, showToast])

  return (
    <div className="min-h-screen bg-[#FFF2F2] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[36px] bg-white/85 shadow-lg p-10 flex flex-col items-center text-center">
        <h1 className="text-[24px] font-bold text-[#1A1C1E]">Calling Emergency</h1>

        <div className="mt-8 w-[190px] h-[190px] rounded-full bg-red-600/15 flex items-center justify-center">
          <span className="text-[72px] font-black text-red-600 tabular-nums">{countDown}</span>
        </div>

        <p className="mt-6 text-[18px] font-semibold text-black">
          Calling emergency in {countDown} seconds...
        </p>

        <button
          type="button"
          onClick={() => {
            setCancelled(true)
            navigate(-1)
          }}
          className="mt-8 w-full h-[56px] rounded-[16px] bg-gray-500 hover:bg-gray-600 text-white text-[18px] font-medium"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
