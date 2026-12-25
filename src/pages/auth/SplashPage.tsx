import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export function SplashPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [showText, setShowText] = useState(false)

  useEffect(() => {
    const t1 = window.setTimeout(() => setShowText(true), 2000)
    const t2 = window.setTimeout(() => {
      navigate(isAuthenticated ? '/dashboard' : '/login', { replace: true })
    }, 5000)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [isAuthenticated, navigate])

  return (
    <div
      className="min-h-screen w-full bg-white flex flex-col items-center justify-center px-6 cursor-pointer"
      onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login', { replace: true })}
    >
      <div className="w-[280px] h-[280px] flex items-center justify-center animate-splash-logo">
        <img
          src="/drawables/splash.png"
          alt="App Logo"
          className="w-full h-full object-contain"
        />
      </div>

      <div
        className={`flex flex-col items-center transition-all duration-1000 overflow-hidden ${
          showText ? 'opacity-100 max-h-48 mt-6' : 'opacity-0 max-h-0 mt-0'
        }`}
      >
        <h1 className="text-[52px] font-black text-[#0D47A1] leading-none tracking-[-1px]">
          ElderEase
        </h1>
        <div className="w-[180px] h-[1px] bg-[#B0BEC5] my-4" />
        <p className="text-[22px] font-medium text-[#546E7A] tracking-[0.5px]">
          Care • Connect • Comfort
        </p>
      </div>
    </div>
  )
}
