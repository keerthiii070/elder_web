import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { authService, getErrorMessage } from '../../services'

export function SignupPage() {
  const { signIn } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [age, setAge] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [emailVerified, setEmailVerified] = useState(false)
  const [otpLoading, setOtpLoading] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [confirmVisible, setConfirmVisible] = useState(false)
  const [isChecked, setIsChecked] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSendOtp = async () => {
    if (!email.trim()) {
      showToast({ type: 'warning', title: 'Enter email' })
      return
    }
    setOtpLoading(true)
    try {
      const preRes = (await authService.preSignup(email.trim())) as {
        status: boolean
        message?: string
        already_verified?: boolean
      }
      if (!preRes.status) {
        showToast({ type: 'error', title: preRes.message || 'Unable to verify email' })
        return
      }
      if (preRes.already_verified) {
        setEmailVerified(true)
        setOtpSent(false)
        showToast({
          type: 'success',
          title: 'Email already verified. Complete the remaining fields to create your account.',
        })
        return
      }
      const otpRes = (await authService.sendEmailOtp(email.trim())) as {
        status: boolean
        message?: string
        already_verified?: boolean
      }
      if (otpRes.status) {
        setOtpSent(true)
        showToast({ type: 'success', title: 'OTP sent' })
      } else if (otpRes.already_verified) {
        setEmailVerified(true)
        setOtpSent(false)
        showToast({
          type: 'success',
          title: 'Email already verified. Complete the remaining fields to create your account.',
        })
      } else {
        showToast({ type: 'error', title: otpRes.message || 'Failed to send OTP' })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setOtpLoading(false)
    }
  }

  const handleVerifyOtp = async () => {
    try {
      const res = await authService.verifyEmailOtp({ email: email.trim(), otp: otp.trim() })
      if (res.status) {
        setEmailVerified(true)
        showToast({ type: 'success', title: 'Email verified' })
      } else {
        showToast({ type: 'error', title: res.message || 'Invalid OTP' })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    }
  }

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault()
    if (!emailVerified || !isChecked) {
      showToast({ type: 'warning', title: 'Complete all steps' })
      return
    }
    setLoading(true)
    setMessage('')
    try {
      const res = await authService.signup({
        fullName: fullName.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        age: age.trim(),
        password: password.trim(),
        confirmPassword: confirmPassword.trim(),
      })
      setMessage(res.message || '')
      if (res.status) {
        signIn(email.trim(), fullName.trim())
        navigate('/personalize', {
          replace: true,
          state: { email: email.trim(), fullName: fullName.trim(), age: age.trim() },
        })
      }
    } catch (err) {
      setMessage(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen w-full bg-[#F3F4F8] bg-cover bg-center p-4 sm:p-8 lg:p-10 flex items-center justify-center relative"
      style={{ backgroundImage: "url('/drawables/signup_bg.png')" }}
    >
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="Back"
        className="absolute top-5 left-5 z-10 w-10 h-10 rounded-full bg-white/75 flex items-center justify-center text-[#1A1C1E] hover:bg-white shadow-sm"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      <div className="w-full max-w-6xl grid lg:grid-cols-12 gap-6 lg:gap-10 items-center pt-10 lg:pt-0">
        {/* Left Illustration & Heading */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 className="text-[32px] lg:text-[40px] font-bold text-[#1A1C1E] leading-tight">
            Register
          </h1>
          <p className="text-[16px] text-gray-700 mt-1">Create your new account</p>

          <img
            src="/drawables/signup_illustration.png"
            alt="Register illustration"
            className="w-[85%] max-w-[380px] h-[220px] lg:h-[320px] object-contain mt-4"
          />

          <p className="hidden lg:block mt-4 text-[14px] text-[#2E2E5D]/80">
            Already have an account?{' '}
            <Link to="/login" className="text-[#6A4CFF] font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          <div className="w-full max-w-[580px] bg-white rounded-[35px] shadow-[0_12px_32px_rgba(46,46,93,0.12)] p-6 sm:p-8">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <SignupField label="Full Name" placeholder="Enter Full Name" value={fullName} onChange={setFullName} />
                <SignupField label="Phone Number" placeholder="Enter Phone Number" value={phoneNumber} onChange={setPhoneNumber} type="tel" />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <SignupField label="Age" placeholder="Enter Age" value={age} onChange={setAge} type="number" />
                <div className="sm:col-span-2">
                  <SignupField
                    label="Email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(val) => {
                      setEmail(val)
                      if (emailVerified) setEmailVerified(false)
                      if (otpSent) setOtpSent(false)
                    }}
                    type="email"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleSendOtp()}
                  disabled={emailVerified || otpLoading}
                  className="h-10 px-5 rounded-full bg-[#6650A4] text-white text-[14px] font-medium flex items-center justify-center disabled:opacity-60"
                >
                  {otpLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : emailVerified ? (
                    'Email Verified ✅'
                  ) : (
                    'Send OTP'
                  )}
                </button>

                {otpSent && !emailVerified && (
                  <div className="flex items-center gap-2 flex-1 min-w-[220px]">
                    <input
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="flex-1 h-10 px-3.5 rounded-[12px] border border-gray-400 text-[14px] bg-white focus:border-[#6A4CFF] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void handleVerifyOtp()}
                      className="h-10 px-4 rounded-full bg-[#6650A4] text-white text-[14px] font-medium shrink-0"
                    >
                      Verify OTP
                    </button>
                  </div>
                )}
              </div>

              <hr className="border-gray-200 my-2" />

              <div className="grid sm:grid-cols-2 gap-4">
                <SignupField
                  label="Password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={setPassword}
                  type={passwordVisible ? 'text' : 'password'}
                  trailing={
                    <button type="button" onClick={() => setPasswordVisible((v) => !v)} className="text-gray-600">
                      {passwordVisible ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    </button>
                  }
                />

                <SignupField
                  label="Confirm Password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  type={confirmVisible ? 'text' : 'password'}
                  trailing={
                    <button type="button" onClick={() => setConfirmVisible((v) => !v)} className="text-gray-600">
                      {confirmVisible ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    </button>
                  }
                />
              </div>

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => setIsChecked(e.target.checked)}
                  className="w-4.5 h-4.5 accent-[#6A4CFF]"
                />
                <span className="text-[14px] text-[#1A1C1E]">I agree to the terms</span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-[56px] rounded-full bg-[#6650A4] hover:bg-[#574293] text-white text-[18px] font-medium flex items-center justify-center transition-colors disabled:opacity-70"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Create Account'}
              </button>

              {message && (
                <p
                  className={`text-[14px] font-semibold text-center ${
                    message.toLowerCase().includes('success') ? 'text-[#2E7D32]' : 'text-red-600'
                  }`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

function SignupField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  trailing,
}: {
  label: string
  placeholder: string
  value: string
  onChange: (val: string) => void
  type?: string
  trailing?: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-[13px] font-bold text-[#1A1C1E] mb-1.5">{label}</label>
      <div className="relative flex items-center">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-[50px] px-4 pr-11 rounded-[12px] border border-gray-400 focus:border-2 focus:border-[#6A4CFF] focus:outline-none text-[15px] bg-white"
        />
        {trailing && <span className="absolute right-3">{trailing}</span>}
      </div>
    </div>
  )
}
