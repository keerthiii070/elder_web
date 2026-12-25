import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { profileService } from '../../services'

export function EmergencyAssistPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [permissionsGranted, setPermissionsGranted] = useState(false)
  const [waLoading, setWaLoading] = useState(false)

  const requestPermissions = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setPermissionsGranted(true)
          showToast({ type: 'success', title: 'All SOS permissions enabled ✅' })
        },
        () => {
          setPermissionsGranted(true)
          showToast({ type: 'warning', title: 'GPS denied, SOS call & WhatsApp remain ready' })
        },
      )
    } else {
      setPermissionsGranted(true)
    }
  }

  const sendWhatsApp = async () => {
    if (!permissionsGranted) {
      showToast({ type: 'warning', title: 'Enable SOS permissions first' })
      return
    }
    setWaLoading(true)
    try {
      const res = await profileService.getEmergencyContact(email)
      if (!res.status || !res.data?.contact_phone) {
        showToast({ type: 'error', title: 'No emergency contact found' })
        return
      }
      const phone = res.data.contact_phone.replace(/[^0-9]/g, '')
      const name = res.data.contact_name || 'Emergency Contact'

      const openWa = (mapLink: string) => {
        const msg = `🚨 SOS ALERT 🚨\nHello ${name},\n${email} needs help immediately!\n\n📍 Location:\n${mapLink}\n\nPlease contact them ASAP.`
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
      }

      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => openWa(`https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`),
          () => openWa('Location unavailable'),
          { timeout: 6000 },
        )
      } else {
        openWa('Location unavailable')
      }
    } finally {
      setWaLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FEF7FF] flex flex-col">
      <header className="h-16 px-4 sm:px-8 flex items-center gap-3 bg-white border-b border-[#EDE7F6]">
        <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="p-2 rounded-full hover:bg-[#F3E9FF]">
          <ArrowLeft className="w-5 h-5 text-[#1A1C1E]" />
        </button>
        <h1 className="text-[22px] font-bold text-[#1A1C1E]">Enable SOS Permissions</h1>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-10 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col items-center text-center">
          <div className="w-[200px] h-[200px] rounded-full bg-[#FFEDED] flex items-center justify-center shadow-inner">
            <span className="text-[58px] font-black text-red-600">SOS</span>
          </div>
          <p
            className={`mt-5 text-[14px] ${
              permissionsGranted ? 'text-[#4A3F8C] font-semibold' : 'text-red-600 font-semibold'
            }`}
          >
            {permissionsGranted
              ? 'Tip: On mobile, shake phone 3 times to start SOS call'
              : 'Permissions are required to use SOS'}
          </p>
        </div>

        <div className="lg:col-span-7 rounded-[28px] bg-white shadow-[0_8px_24px_rgba(46,46,93,0.08)] p-7 sm:p-9 space-y-5">
          <div>
            <h2 className="text-[22px] font-bold text-[#1A1C1E]">SOS needs permission to:</h2>
            <ul className="mt-3 text-[16px] text-[#334155] space-y-2">
              <li>• Open WhatsApp to alert emergency contact</li>
              <li>• Make emergency calls</li>
              <li>• Share your location link</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={requestPermissions}
            className="w-full h-[56px] rounded-[28px] bg-red-600 hover:bg-red-700 text-white text-[17px] font-bold transition-colors"
          >
            Enable SOS Permissions
          </button>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => {
                if (!permissionsGranted) {
                  showToast({ type: 'warning', title: 'Enable SOS permissions first' })
                  return
                }
                navigate('/emergency/sos')
              }}
              className="h-[56px] rounded-[28px] bg-[#6A4CFF] hover:bg-[#5B3EEB] text-white text-[16px] font-bold"
            >
              🚨 EMERGENCY SOS
            </button>

            <button
              type="button"
              disabled={waLoading}
              onClick={() => void sendWhatsApp()}
              className="h-[56px] rounded-[28px] bg-[#25D366] hover:bg-[#1ebe5a] text-white text-[16px] font-bold flex items-center justify-center gap-2"
            >
              {waLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Preparing...
                </>
              ) : (
                '📩 Send WhatsApp Message'
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
