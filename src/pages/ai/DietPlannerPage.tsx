import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  CloudSun,
  Lightbulb,
  Loader2,
  Moon,
  Send,
  Sun,
} from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { aiService, getErrorMessage } from '../../services'

const meals = [
  {
    type: 'BREAKFAST',
    title: 'Steel Cut Oats',
    desc: 'High in fiber to help manage blood sugar levels and keep you full longer.',
    img: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=500',
    icon: Sun,
  },
  {
    type: 'LUNCH',
    title: 'Salmon & Spinach',
    desc: 'Omega-3 fatty acids for heart health, combined with iron-rich leafy greens.',
    img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=500',
    icon: CloudSun,
  },
  {
    type: 'DINNER',
    title: 'Hearty Lentil Soup',
    desc: 'A low-glycemic, protein-rich meal that supports easy digestion before sleep.',
    img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=500',
    icon: Moon,
  },
]

export function DietPlannerPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [prompt, setPrompt] = useState('')
  const [reply, setReply] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAsk = async (e: FormEvent) => {
    e.preventDefault()
    if (!prompt.trim() || !email) return
    setLoading(true)
    setError(null)
    try {
      const res = await aiService.sendDietChat({ email, prompt: prompt.trim() })
      if (!res.status) {
        setError(res.message || 'AI did not respond properly')
        return
      }
      setReply(res.reply || res.message || '')
      setPrompt('')
    } catch (err) {
      const msg = getErrorMessage(err)
      setError(msg)
      showToast({ type: 'error', title: msg })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen px-5 sm:px-8 py-4 pb-10 flex flex-col"
      style={{ background: 'linear-gradient(180deg, #E3DFFF 0%, #F3E7FF 100%)' }}
    >
      <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col space-y-5">
        {/* Header */}
        <header className="flex items-center justify-between gap-4 py-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/50 hover:bg-white flex items-center justify-center text-[#1D1617]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[22px] font-bold text-[#1D1617]">AI Diet Planner</h1>
          <div className="w-10" />
        </header>

        <div className="grid lg:grid-cols-12 gap-6 items-start flex-1">
          {/* Left: Recommended meals + AI Health Insight */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-[#1D1617]">Recommended for Today</h2>
              <span className="px-3 py-1.5 rounded-[12px] bg-[#EBE8FF] text-[#6A4CFF] text-[12px] font-semibold">
                Personalized
              </span>
            </div>

            <div className="space-y-4">
              {meals.map(({ type, title, desc, img, icon: Icon }) => (
                <div
                  key={type}
                  className="rounded-[24px] bg-white p-4 flex items-center gap-4"
                >
                  <img
                    src={img}
                    alt={title}
                    onError={(e) => {
                      e.currentTarget.src = '/drawables/foodd.png'
                    }}
                    className="w-[100px] h-[100px] rounded-[20px] object-cover shrink-0 bg-slate-100"
                  />
                  <div>
                    <div className="flex items-center gap-1 text-[12px] font-bold text-[#1D1617]">
                      <Icon className="w-3.5 h-3.5 text-[#6A4CFF]" />
                      {type}
                    </div>
                    <p className="text-[18px] font-bold text-[#1D1617]">{title}</p>
                    <p className="text-[13px] text-gray-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Health Insight */}
            <div className="rounded-[20px] bg-[#C7BFFF]/50 border border-[#8E76FF]/30 p-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-[12px] bg-[#6A4CFF] flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[16px] font-bold text-[#1D1617]">AI Health Insight</p>
                <p className="mt-1 text-[14px] text-[#4B4B4B] italic">
                  &ldquo;Consistent meal times are key for managing diabetes. Try to have lunch
                  within the same 60-minute window daily.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right: AI response + Input bar */}
          <div className="lg:col-span-5 space-y-4">
            {loading && (
              <div className="rounded-[20px] bg-white p-5 flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-[#6A4CFF]" />
              </div>
            )}

            {error && (
              <p className="rounded-[16px] bg-white p-4 text-[14px] text-red-600">{error}</p>
            )}

            {reply && (
              <div className="rounded-[20px] bg-white p-4 text-[14px] text-[#1D1617] leading-[20px] whitespace-pre-wrap">
                {reply}
              </div>
            )}

            <form
              onSubmit={handleAsk}
              className="rounded-[28px] bg-white px-4 py-2 shadow-[0_6px_16px_rgba(0,0,0,0.08)] flex items-center gap-2"
            >
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask AI for diet advice..."
                className="flex-1 bg-transparent text-[14px] focus:outline-none text-[#1D1617]"
              />
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                aria-label="Send"
                className="w-10 h-10 rounded-full bg-[#6A4CFF] text-white flex items-center justify-center shrink-0 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
