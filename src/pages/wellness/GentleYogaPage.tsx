import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Info, Pause, Timer } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, wellnessService } from '../../services'
import { resolveYogaVideoUrl } from '../../utils/media'

interface YogaPose {
  id: number
  title: string
  description: string
  tip: string
  duration: string
  tag?: string
  videoUrl: string
}

const poses: YogaPose[] = [
  {
    id: 1,
    title: 'Seated Mountain Pose',
    description: 'Keep your spine tall and shoulders relaxed.',
    tip: 'Senior Tip: Sit at the edge of a sturdy chair with feet flat on the floor for better balance.',
    duration: '2 min',
    tag: 'Beginner',
    videoUrl: resolveYogaVideoUrl('yoga1.mp4'),
  },
  {
    id: 2,
    title: 'Gentle Neck Rolls',
    description: 'Release tension in the neck and upper shoulders.',
    tip: 'Senior Tip: Move slowly and only in a range that feels comfortable. Avoid tilting the head too far back.',
    duration: '1.5 min',
    videoUrl: resolveYogaVideoUrl('yoga2.mp4'),
  },
  {
    id: 3,
    title: 'Modified Chair Twist',
    description: 'Improve spinal flexibility safely.',
    tip: "Senior Tip: Use the chair's backrest for support, but don't force the twist. Keep hips facing forward.",
    duration: '2 min',
    videoUrl: resolveYogaVideoUrl('yoga3.mp4'),
  },
  {
    id: 4,
    title: 'Seated Forward Fold',
    description: 'Stretches the back and hamstrings.',
    tip: 'Senior Tip: Rest your hands on your knees or shins. Only fold as far as your body allows without rounding too much.',
    duration: '2 min',
    videoUrl: resolveYogaVideoUrl('yoga4.mp4'),
  },
  {
    id: 5,
    title: 'Standing Side Reach',
    description: 'Gently stretches the sides of the body and improves flexibility.',
    tip: 'Senior Tip: Lift one arm overhead and lean gently to the side while breathing comfortably.',
    duration: '1.5 min',
    videoUrl: resolveYogaVideoUrl('yoga5.mp4'),
  },
  {
    id: 6,
    title: 'Heel Raises',
    description: 'Strengthens calves and improves balance.',
    tip: 'Senior Tip: Hold onto a chair or wall and slowly lift your heels, then lower with control.',
    duration: '2 min',
    videoUrl: resolveYogaVideoUrl('yoga6.mp4'),
  },
  {
    id: 7,
    title: 'Knee-to-Chest',
    description: 'Good for digestion and hip flexibility.',
    tip: 'Senior Tip: Hold behind the thigh instead of the shin if you have sensitive knees.',
    duration: '2 min',
    videoUrl: resolveYogaVideoUrl('yoga7.mp4'),
  },
  {
    id: 8,
    title: 'Seated Arm Circles',
    description: 'Loosens shoulders and improves upper-body mobility.',
    tip: 'Senior Tip: Make slow, gentle circles with your arms and stop if you feel strain.',
    duration: '1 min',
    videoUrl: resolveYogaVideoUrl('yoga8.mp4'),
  },
  {
    id: 9,
    title: 'Standing Weight Shift (Side to Side)',
    description: 'Improves balance and stability while gently engaging the legs.',
    tip: 'Senior Tip: Shift your weight slowly from one foot to the other and hold onto a chair if needed for support.',
    duration: '1 min',
    videoUrl: resolveYogaVideoUrl('yoga9.mp4'),
  },
  {
    id: 10,
    title: 'Reclined Butterfly Rest',
    description: 'Gently relaxes the hips and lower body while calming the mind.',
    tip: 'Senior Tip: Support the knees with pillows or rolled towels for comfort.',
    duration: '3 min',
    videoUrl: resolveYogaVideoUrl('yoga10.mp4'),
  },
]

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function GentleYogaPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [timeLeft, setTimeLeft] = useState(19 * 60)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [completedIds, setCompletedIds] = useState<number[]>([])

  useEffect(() => {
    if (!email) return
    void wellnessService.getYogaToday(email).then((res) => {
      if (res.status && res.poses) {
        setCompletedIds(res.poses.map((p) => Number(p.pose_id)))
      }
    })
  }, [email])

  useEffect(() => {
    if (!isTimerRunning || timeLeft <= 0) return
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setIsTimerRunning(false)
          if (navigator.vibrate) navigator.vibrate(1000)
          showToast({ type: 'success', title: 'Yoga session timer complete!' })
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isTimerRunning, timeLeft, showToast])

  const markDone = async (pose: YogaPose) => {
    try {
      const mins = Math.max(1, Math.round(parseFloat(pose.duration)))
      const res = await wellnessService.saveYogaLog({
        email,
        pose_id: pose.id,
        pose_title: pose.title,
        duration_minutes: mins,
      })
      if (res.status) {
        setCompletedIds((prev) => Array.from(new Set([...prev, pose.id])))
        showToast({ type: 'success', title: `Logged ${pose.title}` })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    }
  }

  const progressPct = Math.max(10, Math.round((completedIds.length / 10) * 100))

  return (
    <div className="min-h-screen bg-[#F7F7F9] px-5 sm:px-8 py-6 pb-12">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="p-2 rounded-full text-[#916BFF] hover:bg-[#916BFF]/10"
          >
            <ArrowLeft className="w-7 h-7" />
          </button>
          <div>
            <h1 className="text-[24px] font-bold text-[#916BFF] leading-tight">Gentle Yoga</h1>
            <p className="text-[14px] text-gray-500">Daily Routine for Vitality</p>
          </div>
        </header>

        {/* Today's Focus Card */}
        <div className="rounded-[24px] bg-[#FDFBFF] p-5 shadow-[0_2px_6px_rgba(0,0,0,0.06)] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2 py-1 rounded-[8px] bg-[#916BFF] text-white text-[10px] font-bold">
              TODAY&apos;S FOCUS
            </span>
            <span className="inline-flex items-center gap-1 text-[14px] font-bold text-[#916BFF]">
              <Info className="w-4 h-4" />
              {isTimerRunning || timeLeft < 19 * 60 ? formatTime(timeLeft) : '19 min total'}
            </span>
          </div>

          <h2 className="text-[20px] font-bold text-[#1A1C1E]">Morning Mobility</h2>

          <div className="w-full h-2 rounded-full bg-[#E8EAF6] overflow-hidden">
            <div
              className="h-full bg-[#916BFF] rounded-full transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] text-gray-500">
              {completedIds.length} of 10 poses completed
            </p>
            <button
              type="button"
              onClick={() => setIsTimerRunning((r) => !r)}
              className="h-8 px-3 rounded-[12px] bg-[#916BFF] text-white text-[12px] font-bold inline-flex items-center gap-1"
            >
              {isTimerRunning ? <Pause className="w-4 h-4" /> : <Timer className="w-4 h-4" />}
              {isTimerRunning ? 'Pause Timer' : 'Start Timer'}
            </button>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center gap-2">
          <img src="/drawables/yoga.png" alt="Yoga" className="w-5 h-5 object-contain" />
          <h2 className="text-[18px] font-bold text-[#424242]">Daily Routine</h2>
        </div>

        {/* All 10 Poses */}
        <div className="grid md:grid-cols-2 gap-6">
          {poses.map((pose) => {
            const done = completedIds.includes(pose.id)
            return (
              <article key={pose.id} className="space-y-3">
                <div className="relative h-[200px] rounded-[24px] overflow-hidden bg-[#E0E0E0]">
                  <video
                    src={pose.videoUrl}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 right-4 px-2 py-1 rounded-[8px] bg-black/60 text-white text-[12px] font-bold">
                    {pose.duration}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[18px] font-bold text-[#1A1C1E]">
                      {pose.id}. {pose.title}
                    </h3>
                    {pose.tag && (
                      <span className="px-2 py-0.5 rounded-[12px] bg-[#F3E5F5] text-[#916BFF] text-[10px] font-bold">
                        {pose.tag}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-start gap-1.5 text-[14px] text-gray-500">
                    {done && <CheckCircle2 className="w-4 h-4 text-[#916BFF] shrink-0 mt-0.5" />}
                    <p>{pose.description}</p>
                  </div>
                </div>

                <div className="rounded-[16px] bg-[#F3E5F5]/50 border border-[#916BFF]/30 p-4 flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#916BFF] shrink-0 mt-0.5" />
                  <p className="text-[13px] text-[#424242] leading-[18px]">{pose.tip}</p>
                </div>

                <button
                  type="button"
                  onClick={() => void markDone(pose)}
                  className="text-[12px] font-bold text-[#916BFF] hover:underline inline-flex items-center gap-1"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {done ? 'Completed today' : 'Mark pose completed'}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
