import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Loader2, Lock, Phone } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { authService, getErrorMessage } from '../../services'

interface LocationState {
  from?: { pathname?: string }
}

export function LoginPage() {
  const { signIn } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as LocationState | null) ?? null
  const redirectTo =
    state?.from?.pathname && state.from.pathname !== '/login'
      ? state.from.pathname
      : '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!email.trim() || !password.trim()) {
      showToast({ type: 'warning', title: 'Please enter email & password' })
      return
    }

    setIsLoading(true)
    try {
      const res = await authService.login({
        email: email.trim(),
        password: password.trim(),
      })

      if (!res.status) {
        const msg = res.message || 'Invalid email or password'
        setError(msg)
        showToast({ type: 'error', title: msg })
        return
      }

      signIn(email.trim(), res.name || '')
      showToast({ type: 'success', title: `Welcome back ${res.name ?? ''} 👋` })
      navigate(redirectTo, { replace: true })
    } catch (err) {
      const msg = getErrorMessage(err)
      setError(msg)
      showToast({ type: 'error', title: msg })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen w-full bg-[#F3F4F8] bg-cover bg-center flex items-center justify-center p-4 sm:p-8 lg:p-12"
      style={{ backgroundImage: "url('/drawables/signup_bg.png')" }}
    >
      <div className="w-full max-w-6xl grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
        {/* Left Brand & Illustration Column (Desktop) */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="hidden lg:flex items-center gap-3 mb-6">
            <img src="/drawables/splash.png" alt="ElderEase" className="w-12 h-12 object-contain" />
            <div>
              <p className="text-[28px] font-black text-[#0D47A1] leading-none">ElderEase</p>
              <p className="text-[13px] font-medium text-[#546E7A] mt-0.5">
                Care • Connect • Comfort
              </p>
            </div>
          </div>

          <img
            src="/drawables/family_illustration.png"
            alt="ElderEase family illustration"
            className="w-[75%] sm:w-[320px] lg:w-full max-w-[440px] h-[180px] sm:h-[220px] lg:h-[320px] object-contain mx-auto lg:mx-0"
          />

          <p className="hidden lg:block mt-4 text-[16px] text-[#2E2E5D]/85 max-w-md leading-relaxed">
            Your everyday companion for hydration, blood pressure, gentle yoga, diet guidance,
            MedScan, and instant SOS safety — synced with your ElderEase Android account.
          </p>
        </div>

        {/* Right Original Android Login Card */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-[460px] bg-white rounded-[35px] shadow-[0_12px_32px_rgba(46,46,93,0.12)] p-6 sm:p-8 lg:p-9">
            <div className="flex flex-col items-center text-center">
              <h1 className="text-[26px] sm:text-[28px] font-semibold text-[#1A1C1E] leading-tight">
                Welcome back
              </h1>
              <p className="text-[15px] text-gray-500 mt-1">Login to your account</p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-1">
                <label htmlFor="login-email" className="text-[12px] font-medium text-[#6A4CFF] ml-2">
                  Email
                </label>
                <div className="relative flex items-center">
                  <Phone className="absolute left-3.5 w-5 h-5 text-[#6A4CFF]" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="w-full h-[54px] pl-11 pr-4 rounded-[12px] border border-gray-400 focus:border-2 focus:border-[#6A4CFF] focus:outline-none text-[16px] text-[#1A1C1E] bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="login-password" className="text-[12px] font-medium text-gray-600 ml-2">
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-5 h-5 text-gray-600" />
                  <input
                    id="login-password"
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    className="w-full h-[54px] pl-11 pr-4 rounded-[12px] border border-gray-400 focus:border-2 focus:border-[#6A4CFF] focus:outline-none text-[16px] text-[#1A1C1E] bg-white"
                  />
                </div>
              </div>

              {error && (
                <p className="text-[13px] text-red-600 font-medium text-center">{error}</p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-[56px] rounded-[16px] bg-[#6A4CFF] hover:bg-[#5B3EEB] active:bg-[#4F32D6] text-white text-[18px] font-medium flex items-center justify-center transition-colors disabled:opacity-70"
                >
                  {isLoading ? (
                    <Loader2 className="w-6 h-6 animate-spin text-white" />
                  ) : (
                    'Sign In'
                  )}
                </button>
              </div>
            </form>

            <div className="mt-4 flex flex-col items-center text-center space-y-2">
              <Link to="/forgot-password" className="text-[14px] text-gray-500 hover:text-[#6A4CFF]">
                Forgot password?
              </Link>
              <p className="text-[12px] text-gray-500 leading-[16px]">
                If your account was deactivated earlier, it will be restored automatically after login.
              </p>
            </div>
          </div>

          <p className="mt-4 text-[14px] text-[#1A1C1E]">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-[#6A4CFF] font-bold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black/15 flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-[#6A4CFF]" />
        </div>
      )}
    </div>
  )
}
