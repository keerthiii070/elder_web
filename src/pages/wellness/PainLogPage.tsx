import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Redo2, Undo2 } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { wellnessService } from '../../services'

interface Point {
  x: number
  y: number
}

function getAreaFromPoint(x: number, y: number): string {
  if (y < 60 && x >= 70 && x <= 130) return 'Head'
  if (y >= 60 && y <= 110 && ((x >= 40 && x <= 95) || (x >= 105 && x <= 160))) return 'Shoulder'
  if (y >= 120 && y <= 180 && (x < 80 || x > 120)) return 'Hand & Wrist'
  if (y >= 100 && y <= 190 && x >= 85 && x <= 115) return 'Hip & Back'
  if (y >= 190 && y <= 245 && x >= 75 && x <= 125) return 'Knee'
  return 'Body'
}

export function PainLogPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const email = user?.email ?? ''

  const [selectedStiffness, setSelectedStiffness] = useState('')
  const [painSeverity, setPainSeverity] = useState(0)
  const [selectedArea, setSelectedArea] = useState('Body')
  const [markedPoints, setMarkedPoints] = useState<Point[]>([])
  const [redoPoints, setRedoPoints] = useState<Point[]>([])
  const [popupMessage, setPopupMessage] = useState('')
  const [showPopup, setShowPopup] = useState(false)
  const popupTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (popupTimer.current) window.clearTimeout(popupTimer.current)
    }
  }, [])

  const showMotivationMessage = (msg: string) => {
    setPopupMessage(msg)
    setShowPopup(true)
    if (popupTimer.current) window.clearTimeout(popupTimer.current)
    popupTimer.current = window.setTimeout(() => setShowPopup(false), 1700)
  }

  const selectedPainLevel =
    painSeverity === 0 ? -1 : painSeverity <= 3 ? 0 : painSeverity <= 7 ? 1 : 2

  const handleBodyClick = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 200
    const y = ((e.clientY - rect.top) / rect.height) * 300
    const pt = { x, y }
    setMarkedPoints((prev) => [...prev, pt])
    setRedoPoints([])
    setSelectedArea(getAreaFromPoint(x, y))
  }

  const handleUndo = () => {
    if (markedPoints.length === 0) return
    const last = markedPoints[markedPoints.length - 1]
    const next = markedPoints.slice(0, -1)
    setMarkedPoints(next)
    setRedoPoints((prev) => [...prev, last])
    if (next.length > 0) {
      const p = next[next.length - 1]
      setSelectedArea(getAreaFromPoint(p.x, p.y))
    } else {
      setSelectedArea('Body')
    }
  }

  const handleRedo = () => {
    if (redoPoints.length === 0) return
    const last = redoPoints[redoPoints.length - 1]
    setRedoPoints((prev) => prev.slice(0, -1))
    setMarkedPoints((prev) => [...prev, last])
    setSelectedArea(getAreaFromPoint(last.x, last.y))
  }

  const handleSeeSolution = async () => {
    if (email && painSeverity > 0) {
      const level = painSeverity <= 3 ? 'LOW' : painSeverity <= 7 ? 'MID' : 'HIGH'
      void wellnessService
        .savePainLog({
          email,
          pain_area: selectedArea,
          pain_points: markedPoints.map((p) => `${Math.round(p.x)},${Math.round(p.y)}`),
          stiffness_minutes: selectedStiffness || '0',
          pain_severity: Math.round(painSeverity),
          pain_level: level,
        })
        .catch(() => {
          // Non-blocking save before navigating to relief screen
        })
    }

    switch (selectedArea) {
      case 'Hand & Wrist':
        navigate('/relief/hand-wrist')
        break
      case 'Knee':
        navigate('/relief/knee')
        break
      case 'Hip & Back':
        navigate('/relief/hip-back')
        break
      case 'Shoulder':
        navigate('/relief/shoulder')
        break
      default:
        showMotivationMessage('Tap on Shoulder, Hand & Wrist, Hip & Back, or Knee to see targeted relief.')
    }
  }

  return (
    <div className="relative min-h-screen bg-[#F8F9FF] px-6 sm:px-10 py-6 pb-12">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#2E2E5D] shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[22px] font-bold text-[#2E2E5D]">Pain Log</h1>
          <div className="w-12" />
        </header>

        <p className="text-[16px] text-gray-500">How are you feeling today?</p>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Body Map */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[18px] font-bold text-[#1D1617]">Select Pain Location</h2>
                <p className="text-[12px] font-medium text-[#6A4CFF]/70">Tap to mark area</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={markedPoints.length === 0}
                  aria-label="Undo"
                  className="w-8 h-8 rounded-full flex items-center justify-center disabled:text-gray-300 text-[#6A4CFF]"
                >
                  <Undo2 className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={redoPoints.length === 0}
                  aria-label="Redo"
                  className="w-8 h-8 rounded-full flex items-center justify-center disabled:text-gray-300 text-[#6A4CFF]"
                >
                  <Redo2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative h-[350px] rounded-[32px] bg-white border-2 border-[#E0E0E0] shadow-[0_6px_18px_rgba(0,0,0,0.06)] flex items-center justify-center">
              <svg
                viewBox="0 0 200 300"
                className="w-[200px] h-[300px] cursor-crosshair select-none"
                onClick={handleBodyClick}
              >
                {/* Head */}
                <circle cx="100" cy="40" r="25" fill="#D1D1E9" />
                {/* Torso */}
                <rect x="90" y="75" width="20" height="80" fill="#D1D1E9" />
                {/* Arms */}
                <line x1="90" y1="80" x2="60" y2="150" stroke="#D1D1E9" strokeWidth="15" strokeLinecap="round" />
                <line x1="110" y1="80" x2="140" y2="150" stroke="#D1D1E9" strokeWidth="15" strokeLinecap="round" />
                {/* Legs */}
                <line x1="95" y1="155" x2="85" y2="245" stroke="#D1D1E9" strokeWidth="18" strokeLinecap="round" />
                <line x1="105" y1="155" x2="115" y2="245" stroke="#D1D1E9" strokeWidth="18" strokeLinecap="round" />
                {/* Marked Points */}
                {markedPoints.map((pt, i) => (
                  <circle key={i} cx={pt.x} cy={pt.y} r="6" fill="#6A4CFF" />
                ))}
              </svg>

              {selectedArea !== 'Body' && (
                <span className="absolute bottom-5 px-3 py-1.5 rounded-[12px] bg-[#6A4CFF] text-white text-[12px] font-bold shadow">
                  {selectedArea}
                </span>
              )}
            </div>
          </div>

          {/* Stiffness, Severity, Face Badges, See Solution */}
          <div className="lg:col-span-7 space-y-6">
            {/* Morning Stiffness */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#F1EDFF] flex items-center justify-center text-[12px]">
                  ☀️
                </span>
                <h2 className="text-[18px] font-bold text-[#1D1617]">Morning Stiffness</h2>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: '0', msg: 'Great! No stiffness today — keep moving 💪' },
                  { value: '15', msg: 'Nice! A little stretch and you’ll feel even better 🌿' },
                  { value: '30+', msg: 'You’re doing well! Gentle movement will help a lot ✨' },
                ].map((opt) => {
                  const active = selectedStiffness === opt.value
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSelectedStiffness(opt.value)
                        showMotivationMessage(opt.msg)
                      }}
                      className={`h-[80px] rounded-[20px] shadow-[0_4px_10px_rgba(0,0,0,0.06)] flex flex-col items-center justify-center transition-colors ${
                        active ? 'bg-[#8E6CEF] text-white' : 'bg-white text-black'
                      }`}
                    >
                      <span className="text-[20px] font-bold">{opt.value}</span>
                      <span
                        className={`text-[10px] font-bold ${
                          active ? 'text-white/70' : 'text-gray-500'
                        }`}
                      >
                        MIN
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Pain Severity */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[18px]">⚡</span>
                  <h2 className="text-[18px] font-bold text-[#1D1617]">Pain Severity</h2>
                </div>
                <div className="flex items-baseline">
                  <span className="text-[28px] font-bold text-[#6A4CFF] tabular-nums">
                    {Math.round(painSeverity)}
                  </span>
                  <span className="text-[14px] text-gray-500">/10</span>
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={painSeverity}
                onChange={(e) => setPainSeverity(Number(e.target.value))}
                onMouseUp={() => {
                  if (painSeverity > 0) {
                    const msg =
                      painSeverity <= 3
                        ? 'You’re doing great 😊 Keep going!'
                        : painSeverity <= 7
                          ? 'You’ve got this 💪 Take breaks and breathe.'
                          : 'You are strong ❤️ Take care and don’t push too hard.'
                    showMotivationMessage(msg)
                  }
                }}
                onTouchEnd={() => {
                  if (painSeverity > 0) {
                    const msg =
                      painSeverity <= 3
                        ? 'You’re doing great 😊 Keep going!'
                        : painSeverity <= 7
                          ? 'You’ve got this 💪 Take breaks and breathe.'
                          : 'You are strong ❤️ Take care and don’t push too hard.'
                    showMotivationMessage(msg)
                  }
                }}
                className="w-full accent-[#6A4CFF]"
              />

              <div className="flex justify-between text-[10px] font-bold text-gray-400">
                <span>NO PAIN</span>
                <span>MODERATE</span>
                <span>SEVERE</span>
              </div>
            </section>

            {/* Interactive Face Badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  face: '😊',
                  label: 'LOW',
                  bg: '#E8F5E9',
                  color: '#4CAF50',
                  level: 0,
                  severity: 2,
                  msg: 'Awesome 😊 Keep staying active and relaxed!',
                },
                {
                  face: '😐',
                  label: 'MID',
                  bg: '#FFF3E0',
                  color: '#FF9800',
                  level: 1,
                  severity: 5,
                  msg: 'You’re managing well 💛 Small steps make big progress.',
                },
                {
                  face: '☹️',
                  label: 'HIGH',
                  bg: '#FFEBEE',
                  color: '#F44336',
                  level: 2,
                  severity: 9,
                  msg: 'Stay strong ❤️ Rest is also healing. You’re not alone.',
                },
              ].map((b) => {
                const active = selectedPainLevel === b.level
                return (
                  <button
                    key={b.label}
                    type="button"
                    onClick={() => {
                      setPainSeverity(b.severity)
                      showMotivationMessage(b.msg)
                    }}
                    className="h-[64px] rounded-[16px] px-2 shadow-[0_4px_10px_rgba(0,0,0,0.06)] flex items-center justify-center gap-2 transition-all"
                    style={{
                      backgroundColor: active ? b.bg : '#FFFFFF',
                      border: active ? `2px solid ${b.color}` : '2px solid transparent',
                    }}
                  >
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[20px]"
                      style={{ backgroundColor: active ? '#FFFFFF' : `${b.bg}33` }}
                    >
                      {b.face}
                    </span>
                    <span
                      className="text-[13px] font-extrabold"
                      style={{ color: active ? b.color : '#6B7280' }}
                    >
                      {b.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* See Solution Button */}
            <button
              type="button"
              onClick={() => void handleSeeSolution()}
              className="w-full h-[64px] rounded-[24px] bg-[#8E6CEF] hover:bg-[#7D5BE0] text-white text-[18px] font-bold shadow-[0_8px_20px_rgba(142,108,239,0.35)] flex items-center justify-center gap-3 transition-colors"
            >
              <span>See Solution</span>
              <CheckCircle2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Center Motivation Popup */}
      {showPopup && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="rounded-[18px] bg-white px-5 py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.18)] text-[14px] font-bold text-[#2E2E5D] text-center max-w-sm">
            {popupMessage}
          </div>
        </div>
      )}
    </div>
  )
}
