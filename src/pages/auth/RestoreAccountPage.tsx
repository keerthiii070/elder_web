import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Loader2, Lock, Mail } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { authService, getErrorMessage } from '../../services'

export function RestoreAccountPage() {
  const { signIn } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return
    setLoading(true)
    try {
      const res = await authService.restoreAccount({
        email: email.trim(),
        password: password.trim(),
      })
      if (!res.status) {
        showToast({ type: 'error', title: res.message || 'Restore failed' })
        return
      }
      const loginRes = await authService.login({
        email: email.trim(),
        password: password.trim(),
      })
      if (loginRes.status) {
        signIn(email.trim(), loginRes.name || '')
        navigate('/dashboard', { replace: true })
      } else {
        navigate('/login', { replace: true })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen w-full bg-[#F3F4F8] bg-cover bg-center flex items-center justify-center p-6"
      style={{ backgroundImage: "url('/drawables/signup_bg.png')" }}
    >
      <div className="w-full max-w-[440px] bg-white rounded-[35px] shadow-[0_12px_32px_rgba(46,46,93,0.12)] p-8 space-y-5">
        <div className="text-center">
          <h1 className="text-[26px] font-semibold text-[#1A1C1E]">Restore Account</h1>
          <p className="text-[14px] text-gray-500 mt-1">
            Reactivate your deactivated ElderEase account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative flex items-center">
            <Mail className="absolute left-3.5 w-5 h-5 text-[#6A4CFF]" />
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-[54px] pl-11 pr-4 rounded-[12px] border border-gray-400 focus:border-2 focus:border-[#6A4CFF] focus:outline-none"
            />
          </div>
          <div className="relative flex items-center">
            <Lock className="absolute left-3.5 w-5 h-5 text-gray-600" />
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-[54px] pl-11 pr-4 rounded-[12px] border border-gray-400 focus:border-2 focus:border-[#6A4CFF] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full h-[56px] rounded-[16px] bg-[#6A4CFF] text-white text-[18px] font-medium flex items-center justify-center"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Restore Account'}
          </button>
        </form>

        <div className="text-center">
          <Link to="/login" className="text-[14px] text-[#6A4CFF] font-semibold">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
