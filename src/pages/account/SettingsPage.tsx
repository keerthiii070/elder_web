import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, Shield, Trash2 } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { authService, getErrorMessage } from '../../services'

export function SettingsPage() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const { showToast } = useToast()

  const [showDelete, setShowDelete] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleConfirmDelete = async () => {
    if (!user?.email) {
      showToast({ type: 'error', title: 'Session expired' })
      return
    }
    setShowDelete(false)
    setLoading(true)
    try {
      const res = await authService.softDeleteAccount(user.email)
      if (res.status) {
        await signOut()
        showToast({ type: 'info', title: res.message || 'Account deactivated' })
        navigate('/login', { replace: true })
      } else {
        showToast({ type: 'error', title: res.message || 'Unknown error' })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FEF7FF] flex flex-col">
      <header className="h-16 px-4 sm:px-8 flex items-center gap-3 bg-white border-b border-[#EDE7F6]">
        <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="p-2 rounded-full hover:bg-[#F3E9FF]">
          <ArrowLeft className="w-5 h-5 text-[#1A1C1E]" />
        </button>
        <h1 className="text-[22px] font-bold text-[#1A1C1E]">Settings</h1>
      </header>

      <div className="max-w-3xl w-full mx-auto p-5 sm:p-8 space-y-4">
        <button
          type="button"
          onClick={() => setShowPrivacy(true)}
          className="w-full rounded-[20px] bg-[#ECE6F0] hover:bg-[#E4DCE9] transition-colors p-5 flex items-center gap-4 text-left"
        >
          <Shield className="w-6 h-6 text-[#49454F]" />
          <div>
            <p className="text-[16px] font-bold text-black">Privacy Policy</p>
            <p className="text-[13px] text-gray-500">Read how we protect your data</p>
          </div>
        </button>

        <hr className="border-gray-300" />

        <button
          type="button"
          onClick={() => setShowDelete(true)}
          className="w-full rounded-[20px] bg-[#ECE6F0] hover:bg-[#FFEDED] transition-colors p-5 flex items-center gap-4 text-left"
        >
          <Trash2 className="w-6 h-6 text-red-600" />
          <div>
            <p className="text-[16px] font-bold text-red-600">Delete Account</p>
            <p className="text-[13px] text-gray-500">Deactivate your account safely</p>
          </div>
        </button>
      </div>

      {showPrivacy && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-[28px] bg-[#ECE6F0] p-6 space-y-4">
            <h2 className="text-[22px] font-bold text-[#1D1B20]">Privacy Policy</h2>
            <p className="text-[14px] text-[#49454F] leading-relaxed">
              Your ElderEase health profile, hydration logs, vitals, and emergency contacts are
              stored securely in your shared ElderEase database and used only to support your care.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowPrivacy(false)}
                className="text-[#6650A4] font-semibold px-3 py-1"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showDelete && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-[28px] bg-[#ECE6F0] p-6 space-y-4">
            <h2 className="text-[22px] font-bold text-[#1D1B20]">Delete Account</h2>
            <p className="text-[14px] text-[#49454F] whitespace-pre-line leading-relaxed">
              {'Your account will be deactivated.\n\nYou can restore your account within 30 days by signing up again with the same email.\n\n⚠ After 30 days, your account and all data will be permanently deleted.\n\nDo you want to continue?'}
            </p>
            <div className="flex justify-end gap-4 pt-2">
              <button
                type="button"
                onClick={() => setShowDelete(false)}
                className="text-[#6650A4] font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmDelete()}
                className="text-red-600 font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 z-50 bg-black/20 flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-[#6A4CFF]" />
        </div>
      )}
    </div>
  )
}
