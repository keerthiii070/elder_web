import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Check, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useToast } from '../../components/ui'
import { authService, getErrorMessage } from '../../services'

interface ResetState {
  email?: string
}

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { showToast } = useToast()
  const state = (location.state as ResetState | null) ?? null

  const [email] = useState(state?.email ?? '')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)

  const isStrongPassword = (value: string) =>
    value.length >= 8 &&
    /[A-Z]/.test(value) &&
    /[a-z]/.test(value) &&
    /[0-9]/.test(value) &&
    /[^A-Za-z0-9\s]/.test(value)

  const handleReset = async () => {
    if (!isStrongPassword(password)) {
      showToast({
        type: 'warning',
        title:
          'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character.',
      })
      return
    }
    if (password !== confirmPassword) {
      showToast({ type: 'warning', title: 'Passwords do not match' })
      return
    }
    setLoading(true)
    try {
      const res = await authService.resetPassword({ email, password })
      if (res.status) {
        showToast({ type: 'success', title: 'Password reset successful' })
        navigate('/login', { replace: true })
      } else {
        showToast({ type: 'error', title: res.message || 'Reset failed' })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen w-full bg-[#F7F7F7] bg-cover bg-center p-6 flex items-center justify-center"
      style={{ backgroundImage: "url('/drawables/lavender_bg.png')" }}
    >
      <div className="w-full max-w-5xl grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex justify-center">
          <img
            src="/drawables/reset.png"
            alt="Reset password illustration"
            className="w-[85%] max-w-[380px] h-[210px] lg:h-[300px] object-contain"
          />
        </div>

        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[440px] bg-white/85 backdrop-blur-sm rounded-[32px] shadow-[0_12px_32px_rgba(46,46,93,0.1)] p-7 sm:p-9">
            <h1 className="text-[26px] font-bold text-[#333333] text-center">Create New Password</h1>

            <div className="w-full mt-6 space-y-4">
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="New Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-[54px] px-4 pr-11 rounded-[12px] border border-gray-400 bg-white focus:outline-none focus:border-2 focus:border-[#6A4CFF]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 text-gray-600"
                >
                  {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>

              <div className="relative flex items-center">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-[54px] px-4 pr-11 rounded-[12px] border border-gray-400 bg-white focus:outline-none focus:border-2 focus:border-[#6A4CFF]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 text-gray-600"
                >
                  {showConfirm ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="w-full mt-5 rounded-[12px] bg-[#FFF4C7] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[14px] text-[#444444]">
                <Check className="w-5 h-5 text-[#4CAF50]" />
                <span>At least 8 characters long</span>
              </div>
              <div className="flex items-center gap-2 text-[14px] text-[#444444]">
                <Check className="w-5 h-5 text-[#4CAF50]" />
                <span>Uppercase, lowercase, number &amp; special character</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleReset()}
              disabled={loading}
              className="mt-6 w-full h-[55px] rounded-[30px] bg-[#FF7F73] hover:bg-[#f06e62] text-white text-[18px] font-medium flex items-center justify-center disabled:opacity-70"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Reset Password'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
