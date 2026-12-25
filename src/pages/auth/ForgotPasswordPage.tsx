import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { useToast } from '../../components/ui'
import { authService, getErrorMessage } from '../../services'

export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [email, setEmail] = useState('')
  const [showOtp, setShowOtp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const refs = useRef<Array<HTMLInputElement | null>>([])

  const otp = digits.join('')

  const handleSend = async () => {
    if (!email.trim()) {
      showToast({ type: 'warning', title: 'Enter email' })
      return
    }
    setLoading(true)
    try {
      const res = await authService.forgotPassword(email.trim())
      if (res.status) {
        setShowOtp(true)
      } else {
        showToast({ type: 'error', title: res.message || 'Unable to send OTP' })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async () => {
    if (otp.length < 6) {
      showToast({ type: 'warning', title: 'Enter 6-digit OTP' })
      return
    }
    setLoading(true)
    try {
      const res = await authService.verifyOtp({ email: email.trim(), otp })
      if (res.status) {
        navigate('/reset-password', { state: { email: email.trim() } })
      } else {
        showToast({ type: 'error', title: res.message || 'Invalid OTP' })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setLoading(false)
    }
  }

  const updateDigit = (index: number, value: string) => {
    const d = value.replace(/\D/g, '').slice(-1)
    setDigits((prev) => {
      const next = [...prev]
      next[index] = d
      return next
    })
    if (d && index < 5) {
      refs.current[index + 1]?.focus()
    }
  }

  return (
    <div
      className="min-h-screen w-full bg-[#F7F7F7] bg-cover bg-center p-6 flex items-center justify-center relative"
      style={{ backgroundImage: "url('/drawables/lavender_bg.png')" }}
    >
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="Back"
        className="absolute top-5 left-5 w-10 h-10 rounded-full bg-white/75 flex items-center justify-center text-[#1A1C1E]"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <div className="w-full max-w-5xl grid lg:grid-cols-12 gap-8 items-center">
        <div className="hidden lg:flex lg:col-span-6 justify-center">
          <img
            src="/drawables/forgot_password_illustration.png"
            alt="Forgot password illustration"
            className="w-full max-w-[400px] h-[300px] object-contain"
          />
        </div>

        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[440px] bg-white/85 backdrop-blur-sm rounded-[32px] shadow-[0_12px_32px_rgba(46,46,93,0.1)] p-7 sm:p-9 flex flex-col items-center">
            <h1 className="text-[26px] font-bold text-[#1A1C1E]">Forgot Password</h1>
            <p className="mt-2 text-[15px] text-gray-500">Enter your registered email</p>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-6 w-full h-[54px] px-4 rounded-[12px] border border-gray-400 bg-white focus:border-2 focus:border-[#6A4CFF] focus:outline-none text-[16px]"
            />

            <button
              type="button"
              onClick={() => void handleSend()}
              disabled={loading}
              className="mt-6 w-full h-[55px] rounded-[30px] bg-[#FF7F73] hover:bg-[#f06e62] text-white text-[18px] font-medium flex items-center justify-center disabled:opacity-70"
            >
              {loading && !showOtp ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Continue'}
            </button>

            {showOtp && (
              <div className="w-full mt-8 flex flex-col items-center">
                <h2 className="text-[22px] font-bold text-[#1A1C1E]">Verify OTP</h2>
                <p className="text-[14px] text-gray-500 text-center mt-1">Code sent to {email}</p>

                <div className="mt-5 w-full grid grid-cols-6 gap-2.5">
                  {digits.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => {
                        refs.current[i] = el
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => updateDigit(i, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Backspace' && !digit && i > 0) {
                          refs.current[i - 1]?.focus()
                        }
                      }}
                      className="aspect-square w-full rounded-[14px] border border-gray-400 bg-white text-center text-[20px] font-bold text-black focus:border-2 focus:border-[#6A4CFF] focus:outline-none"
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => void handleVerify()}
                  disabled={loading}
                  className="mt-6 w-full h-[55px] rounded-[30px] bg-[#FF7F73] hover:bg-[#f06e62] text-white text-[18px] font-medium flex items-center justify-center disabled:opacity-70"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Verify & Continue'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
