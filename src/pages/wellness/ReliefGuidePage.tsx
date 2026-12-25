import { useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Accessibility,
  Accessibility as AccessibilityNew,
  ArrowLeft,
  ArrowUpToLine,
  Bed,
  BriefcaseMedical,
  ChevronDown,
  ChevronUp,
  Droplets,
  Dumbbell,
  Footprints,
  Info,
  Pill,
  Ruler,
  Scale,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Timer,
  UserRound,
  X,
  Armchair,
} from 'lucide-react'

function ImageModal({ src, onClose, accent }: { src: string | null; onClose: () => void; accent: string }) {
  if (!src) return null
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[16px] bg-white p-3 shadow-xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={src}
          alt="Exercise guide"
          className="w-full max-h-[360px] object-contain rounded-[12px]"
        />
        <button
          type="button"
          onClick={onClose}
          className="mt-4 px-5 py-2 font-bold text-[14px]"
          style={{ color: accent }}
        >
          CLOSE
        </button>
      </div>
    </div>
  )
}

function InfoModal({
  open,
  title,
  text,
  accent,
  onClose,
}: {
  open: boolean
  title: string
  text: string
  accent: string
  onClose: () => void
}) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[16px] bg-white p-6 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-[20px] font-bold text-[#1A1C1E]">{title}</h2>
        <p className="text-[14px] text-gray-600 leading-relaxed">{text}</p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 font-bold text-[14px]"
            style={{ color: accent }}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-[18px] font-bold text-[#2E2E5D]">{children}</h2>
}

function HandWristRelief() {
  const navigate = useNavigate()
  const [showInfo, setShowInfo] = useState(false)
  const [selectedImg, setSelectedImg] = useState<string | null>(null)
  const [openSev, setOpenSev] = useState<number | null>(null)

  const durations = [
    {
      time: '0-15 mins',
      title: 'Gentle Flexing',
      desc: 'Light movement to reduce morning stiffness.',
      btn: 'VIEW EXERCISES',
      img: '/drawables/hand1.png',
      modalImg: '/drawables/wrist1.png',
    },
    {
      time: '15-30 mins',
      title: 'Warm Soak',
      desc: 'Soak for 10 minutes to relax deep joint tissue.',
      btn: 'VIEW GUIDE',
      img: '/drawables/hand2.png',
      modalImg: '/drawables/wrist2.png',
    },
    {
      time: '30+ mins',
      title: 'Finger Glides',
      desc: 'Therapeutic glides for persistent stiffness.',
      btn: 'VIEW EXERCISES',
      img: '/drawables/hand3.png',
      modalImg: '/drawables/wrist3.png',
    },
  ]

  const severities = [
    {
      title: 'Low Pain (1-3): Gentle Flexing',
      desc: 'Maintain mobility with non-strenuous movement.',
      Icon: Dumbbell,
      bg: '#E8F5E9',
      tint: '#4CAF50',
      expanded:
        '• Keep joints moving with light stretches.\n• Apply warmth for 10-15 minutes.\n• Use ergonomic tools for daily tasks.\n• Stay hydrated to maintain joint lubrication.',
    },
    {
      title: 'Moderate Pain (4-6): Compression',
      desc: 'Apply light pressure to manage swelling and pain.',
      Icon: AccessibilityNew,
      bg: '#FFFDE7',
      tint: '#FBC02D',
      expanded:
        '• Use compression gloves or a light wrap.\n• Rest the affected hand for 30 minutes every 2 hours.\n• Apply topical anti-inflammatory gels.\n• Avoid heavy lifting or tight gripping.',
    },
    {
      title: 'High Pain (7-10): Maximum Rest',
      desc: 'Immediately cease activity and seek professional advice.',
      Icon: X,
      bg: '#FFEBEE',
      tint: '#E53935',
      expanded:
        '• Total rest: Stop all strenuous activities.\n• Use cold packs to reduce acute swelling.\n• Elevate the hand above heart level.\n• Contact your doctor immediately if pain persists.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#FBFBFF] pb-10">
      <InfoModal
        open={showInfo}
        title="Information & Disclaimer"
        text="This screen provides general suggestions for hand and wrist relief. The exercises and remedies listed are for educational purposes. Please consult with a healthcare professional before starting any new exercise routine or taking new supplements, especially if you have pre-existing conditions."
        accent="#9C27B0"
        onClose={() => setShowInfo(false)}
      />
      <ImageModal src={selectedImg} onClose={() => setSelectedImg(null)} accent="#9C27B0" />

      <header
        className="w-full px-5 py-6 text-white"
        style={{ background: 'linear-gradient(180deg, #9C27B0 0%, #7B1FA2 100%)' }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[20px] sm:text-[24px] font-bold text-center leading-tight">
            Full Hand &amp; Wrist Relief
          </h1>
          <button
            type="button"
            onClick={() => setShowInfo(true)}
            aria-label="Info"
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 pt-6 space-y-6">
        <section className="space-y-4">
          <SectionTitle>Relief by Duration</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4">
            {durations.map((d) => (
              <div
                key={d.time}
                className="rounded-[24px] bg-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center gap-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[16px] font-bold text-[#2E2E5D]">
                    {d.time}: {d.title}
                  </p>
                  <p className="text-[12px] text-gray-500 py-1">{d.desc}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedImg(d.modalImg)}
                    className="h-9 px-4 rounded-[18px] bg-[#FF4081] text-white text-[11px] font-bold"
                  >
                    {d.btn}
                  </button>
                </div>
                <img
                  src={d.img}
                  alt={d.title}
                  className="w-[60px] h-[60px] rounded-[16px] object-cover shrink-0"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle>Relief by Severity Level</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4 items-start">
            {severities.map((s, idx) => {
              const open = openSev === idx
              const Icon = s.Icon
              return (
                <div
                  key={s.title}
                  className="rounded-[24px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenSev(open ? null : idx)}
                    className="w-full p-4 flex items-center gap-3 text-left"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-[15px] font-bold text-[#2E2E5D]">{s.title}</p>
                      <p className="text-[12px] text-gray-500 py-1">{s.desc}</p>
                    </div>
                    <div
                      className="w-[50px] h-[50px] rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: s.bg, color: s.tint }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    {open ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
                    )}
                  </button>
                  {open && (
                    <div className="px-4 pb-4 space-y-2 border-t border-gray-200/70 pt-3">
                      <p className="text-[12px] font-bold" style={{ color: s.tint }}>
                        WHAT TO DO:
                      </p>
                      <p className="text-[13px] text-[#4B5563] whitespace-pre-line leading-[18px]">
                        {s.expanded}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <section className="space-y-4">
            <SectionTitle>Instant Relief Tools</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Paraffin Wax Treatment', Icon: Droplets },
                { title: 'Cold Compression', Icon: Snowflake },
              ].map(({ title, Icon }) => (
                <div
                  key={title}
                  className="h-[100px] rounded-[20px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] p-3 flex flex-col items-center justify-center text-center gap-2"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F9F5FF] flex items-center justify-center text-[#9C27B0]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-[12px] font-bold text-[#2E2E5D]">{title}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>Remedies &amp; Medications</SectionTitle>
            <div className="space-y-3">
              {[
                { title: 'OTC Gels (Voltaren/Arnica)', desc: 'Topical relief for localized pain.', Icon: Pill },
                { title: 'Turmeric & Ginger', desc: 'Natural anti-inflammatory supplements.', Icon: Sparkles },
              ].map(({ title, desc, Icon }) => (
                <div
                  key={title}
                  className="rounded-[16px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#F9F5FF] flex items-center justify-center text-[#9C27B0] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#2E2E5D]">{title}</p>
                    <p className="text-[11px] text-gray-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="rounded-[24px] bg-[#F9F5FF] p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#E9D5FF] flex items-center justify-center text-[#9333EA]">
              <Info className="w-5 h-5" />
            </div>
            <h2 className="text-[14px] font-bold text-[#7E22CE]">WHAT TO DO NOW</h2>
          </div>
          <ul className="space-y-2">
            {[
              'Avoid heavy lifting or gripping today.',
              'Wear your wrist brace during sleep.',
              'Set a timer for 20-min rest intervals.',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[13px] text-[#4B5563]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9333EA] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}

function KneeRelief() {
  const navigate = useNavigate()
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [selectedImg, setSelectedImg] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-[#FBFBFF] pb-10">
      <InfoModal
        open={showDisclaimer}
        title="Medical Disclaimer"
        text="The information provided here is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition."
        accent="#A033FF"
        onClose={() => setShowDisclaimer(false)}
      />
      <ImageModal src={selectedImg} onClose={() => setSelectedImg(null)} accent="#A033FF" />

      <header
        className="w-full px-5 py-6 text-white"
        style={{ background: 'linear-gradient(180deg, #A033FF 0%, #8E24AA 100%)' }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[20px] sm:text-[24px] font-bold text-center">Knee Pain Relief</h1>
          <button
            type="button"
            onClick={() => setShowDisclaimer(true)}
            aria-label="Info"
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 pt-6 space-y-6">
        <section className="space-y-4">
          <SectionTitle>Relief by Duration</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { time: '0-15 mins', title: 'Seated Leg Extensions', subtitle: 'MILD RELIEF', btn: 'VIEW EXERCISE', img: '/drawables/leg.png', modal: '/drawables/legex.png' },
              { time: '15-30 mins', title: 'Heat/Cold Therapy', subtitle: 'DEEP RELAXATION', btn: 'VIEW GUIDE', img: '/drawables/cold.png', modal: '/drawables/heco.png' },
              { time: '30+ mins', title: 'Gentle Yoga/Tai Chi', subtitle: 'MINDFUL RECOVERY', btn: 'VIEW', img: '/drawables/tai.png', modal: '/drawables/yogi.png' },
            ].map((c) => (
              <div
                key={c.time}
                className="rounded-[24px] bg-white p-3 shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center gap-4"
              >
                <img src={c.img} alt={c.title} className="w-20 h-20 rounded-[16px] object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-[#2E2E5D]">
                    {c.time}: {c.title}
                  </p>
                  <p className="text-[10px] font-bold text-[#A033FF] py-1">{c.subtitle}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedImg(c.modal)}
                    className="h-9 px-4 rounded-[18px] bg-[#FF4081] text-white text-[11px] font-bold"
                  >
                    {c.btn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle>Relief by Severity</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: 'Low Pain (1-3): Gentle Flexing', desc: 'RECOMMENDED FOR STIFFNESS', btn: 'VIEW STRETCHES', bg: '#E0F2F1', tint: '#00BFA5', Icon: AccessibilityNew, modal: '/drawables/flex.png' },
              { title: 'Moderate Pain (4-6): Compression', desc: 'REDUCE SWELLING NOW', btn: 'VIEW GUIDE', bg: '#FFF3E0', tint: '#FF9100', Icon: Timer, modal: '/drawables/com.png' },
              { title: 'High Pain (7-10): Maximum Rest', desc: 'IMMEDIATE ATTENTION', btn: null, bg: '#FFEBEE', tint: '#EF5350', Icon: ShieldCheck, modal: null },
            ].map(({ title, desc, btn, bg, tint, Icon, modal }) => (
              <div
                key={title}
                className="rounded-[24px] bg-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center gap-4"
              >
                <div
                  className="w-[50px] h-[50px] rounded-[12px] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: bg, color: tint }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-[14px] font-bold text-[#2E2E5D]">{title}</p>
                  <p className="text-[10px] font-bold" style={{ color: tint }}>
                    {desc}
                  </p>
                  {btn && modal && (
                    <button
                      type="button"
                      onClick={() => setSelectedImg(modal)}
                      className="w-full h-8 rounded-[8px] text-white text-[11px] font-bold mt-1"
                      style={{ backgroundColor: tint }}
                    >
                      {btn}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <section className="space-y-4">
            <SectionTitle>Instant Relief Tools</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Knee Support Brace', Icon: AccessibilityNew },
                { title: 'Reusable Ice Pack', Icon: Snowflake },
              ].map(({ title, Icon }) => (
                <div
                  key={title}
                  className="h-[100px] rounded-[20px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] p-3 flex flex-col items-center justify-center text-center gap-2"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F9F5FF] flex items-center justify-center text-[#9C27B0]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-[12px] font-bold text-[#2E2E5D]">{title}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>Remedies &amp; Medications</SectionTitle>
            <div className="space-y-3">
              {[
                { title: 'Topical NSAID Gels', subtitle: 'FAST ABSORPTION', Icon: Pill },
                { title: 'Acetaminophen', subtitle: 'ORAL RELIEF', Icon: ShieldCheck },
              ].map(({ title, subtitle, Icon }) => (
                <div
                  key={title}
                  className="rounded-[16px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#F9F5FF] flex items-center justify-center text-[#A033FF] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#2E2E5D]">{title}</p>
                    <p className="text-[10px] font-bold text-[#A033FF]">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="rounded-[24px] bg-[#F9F5FF] p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#9C27B0] flex items-center justify-center text-white">
              <Info className="w-5 h-5" />
            </div>
            <h2 className="text-[14px] font-bold text-[#7E22CE]">WHAT TO DO NOW</h2>
          </div>
          <div className="space-y-3">
            {[
              { Icon: ArrowUpToLine, text: 'Elevate your leg' },
              { Icon: Scale, text: 'Maintain healthy weight' },
              { Icon: Footprints, text: 'Use a cane for stability' },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-4 text-[14px] font-medium text-[#4B5563]">
                <Icon className="w-5 h-5 text-[#A033FF] shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

function HipBackRelief() {
  const navigate = useNavigate()
  const [selectedImg, setSelectedImg] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-[#FBFBFF] pb-10">
      <ImageModal src={selectedImg} onClose={() => setSelectedImg(null)} accent="#A033FF" />

      <header
        className="w-full px-5 py-6 text-white"
        style={{ background: 'linear-gradient(180deg, #A033FF 0%, #8E24AA 100%)' }}
      >
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center pr-10">
            <h1 className="text-[20px] sm:text-[24px] font-bold">Hip &amp; Back Relief</h1>
            <p className="text-[12px] font-bold text-white/80">TARGETED RELIEF HUB</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 pt-6 space-y-6">
        <section className="space-y-4">
          <SectionTitle>Relief by Duration</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { time: '0-15 mins', title: 'Pelvic Tilts', subtitle: 'GENTLE STRETCH', btn: 'VIEW EXERCISE', img: '/drawables/hip1.png', modal: '/drawables/pelvic.png' },
              { time: '15-30 mins', title: 'Lumbar Heat Wrap', subtitle: 'SOOTHING WARMTH', btn: 'VIEW GUIDE', img: '/drawables/hip2.png', modal: '/drawables/heat.png' },
              { time: '30+ mins', title: 'Water Aerobics', subtitle: 'LOW IMPACT ACTIVITY', btn: 'VIEW', img: '/drawables/hip3.png', modal: '/drawables/wateraero.png' },
            ].map((c) => (
              <div
                key={c.time}
                className="rounded-[24px] bg-white p-3 shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center gap-4"
              >
                <img src={c.img} alt={c.title} className="w-20 h-20 rounded-[16px] object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-[#2E2E5D]">
                    {c.time}: {c.title}
                  </p>
                  <p className="text-[10px] font-bold text-[#A033FF] py-1">{c.subtitle}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedImg(c.modal)}
                    className="h-9 px-4 rounded-[18px] bg-[#FF4081] text-white text-[11px] font-bold"
                  >
                    {c.btn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle>Relief by Severity</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: 'Low Pain (1-3): Cat-Cow Stretch', desc: 'GENTLE MOBILITY', btn: 'VIEW STRETCHES', bg: '#E0F2F1', tint: '#00BFA5', Icon: AccessibilityNew, modal: '/drawables/cat.png' },
              { title: 'Moderate Pain (4-6): Support Belt', desc: 'STABILIZE LUMBAR', btn: 'VIEW GUIDE', bg: '#FFF3E0', tint: '#FF9100', Icon: UserRound, modal: '/drawables/belt.png' },
              { title: 'High Pain (7-10): Rest & Call Doctor', desc: 'IMMEDIATE ATTENTION', btn: null, bg: '#FFEBEE', tint: '#EF5350', Icon: BriefcaseMedical, modal: null },
            ].map(({ title, desc, btn, bg, tint, Icon, modal }) => (
              <div
                key={title}
                className="rounded-[24px] bg-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center gap-4"
              >
                <div
                  className="w-[50px] h-[50px] rounded-[12px] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: bg, color: tint }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-[14px] font-bold text-[#2E2E5D]">{title}</p>
                  <p className="text-[10px] font-bold" style={{ color: tint }}>
                    {desc}
                  </p>
                  {btn && modal && (
                    <button
                      type="button"
                      onClick={() => setSelectedImg(modal)}
                      className="w-full h-8 rounded-[8px] text-white text-[11px] font-bold mt-1"
                      style={{ backgroundColor: tint }}
                    >
                      {btn}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <section className="space-y-4">
            <SectionTitle>Instant Relief Tools</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Lumbar Support Pillow', img: '/drawables/pillow.png' },
                { title: 'Hip Compression Wrap', img: '/drawables/wrap.png' },
              ].map((t) => (
                <div
                  key={t.title}
                  className="rounded-[20px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] overflow-hidden pb-3 flex flex-col items-center"
                >
                  <img
                    src={t.img}
                    alt={t.title}
                    className="w-full h-[96px] p-2 object-cover rounded-[16px]"
                  />
                  <p className="text-[12px] font-bold text-[#2E2E5D] text-center px-2">
                    {t.title}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>Remedies &amp; Medications</SectionTitle>
            <div className="space-y-3">
              {[
                { title: 'Topical Gels', subtitle: 'FAST ABSORPTION', Icon: Pill },
                { title: 'Anti-inflammatories', subtitle: 'PAIN REDUCTION', Icon: ShieldCheck },
              ].map(({ title, subtitle, Icon }) => (
                <div
                  key={title}
                  className="rounded-[16px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#F9F5FF] flex items-center justify-center text-[#A033FF] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#2E2E5D]">{title}</p>
                    <p className="text-[10px] font-bold text-[#A033FF]">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="rounded-[24px] bg-[#F9F5FF] p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#9C27B0] flex items-center justify-center text-white">
              <Info className="w-5 h-5" />
            </div>
            <h2 className="text-[14px] font-bold text-[#7E22CE]">WHAT TO DO NOW</h2>
          </div>
          <div className="space-y-3">
            {[
              { Icon: AccessibilityNew, text: 'Avoid heavy lifting' },
              { Icon: Armchair, text: 'Use ergonomic chairs' },
              { Icon: Ruler, text: 'Keep a straight posture' },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-4 text-[14px] font-medium text-[#4B5563]">
                <Icon className="w-5 h-5 text-[#A033FF] shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

function ShoulderRelief() {
  const navigate = useNavigate()
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [selectedImg, setSelectedImg] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-[#FBFBFF] pb-10">
      <InfoModal
        open={showDisclaimer}
        title="Medical Disclaimer"
        text="The information provided here is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition."
        accent="#A033FF"
        onClose={() => setShowDisclaimer(false)}
      />
      <ImageModal src={selectedImg} onClose={() => setSelectedImg(null)} accent="#A033FF" />

      <header
        className="w-full px-5 py-6 text-white"
        style={{ background: 'linear-gradient(180deg, #A033FF 0%, #8E24AA 100%)' }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[20px] sm:text-[24px] font-bold text-center">Shoulder Relief</h1>
          <button
            type="button"
            onClick={() => setShowDisclaimer(true)}
            aria-label="Info"
            className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 pt-6 space-y-6">
        <section className="space-y-4">
          <SectionTitle>Relief by Duration</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { time: '0-15 mins', title: 'Shoulder Pendulums', subtitle: 'GENTLE MOTION', btn: 'VIEW EXERCISE', img: '/drawables/shou1.png', modal: '/drawables/pend.png' },
              { time: '15-30 mins', title: 'Heat Wrap Therapy', subtitle: 'DEEP SOOTHING', btn: 'VIEW GUIDE', img: '/drawables/shou2.png', modal: '/drawables/heatwra.png' },
              { time: '30+ mins', title: 'Gentle Arm Circles', subtitle: 'ACTIVE RECOVERY', btn: 'VIEW', img: '/drawables/shou3.png', modal: '/drawables/arm.png' },
            ].map((c) => (
              <div
                key={c.time}
                className="rounded-[24px] bg-white p-3 shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center gap-4"
              >
                <img src={c.img} alt={c.title} className="w-20 h-20 rounded-[16px] object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-bold text-[#2E2E5D]">
                    {c.time}: {c.title}
                  </p>
                  <p className="text-[10px] font-bold text-[#A033FF] py-1">{c.subtitle}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedImg(c.modal)}
                    className="h-9 px-4 rounded-[18px] bg-[#FF4081] text-white text-[11px] font-bold"
                  >
                    {c.btn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle>Relief by Severity</SectionTitle>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: 'Low Pain: Cross-Body Stretch', desc: 'FLEXIBILITY FOCUS', btn: 'VIEW STRETCH', bg: '#E0F2F1', tint: '#00BFA5', Icon: Accessibility, modal: '/drawables/cross.png' },
              { title: 'Moderate Pain: Shoulder Brace', desc: 'COMPRESSION & SUPPORT', btn: 'VIEW GUIDE', bg: '#FFF3E0', tint: '#FF9100', Icon: AccessibilityNew, modal: '/drawables/brace.png' },
              { title: 'High Pain: Immobilize & Call Doctor', desc: 'RESTRICT MOVEMENT', btn: null, bg: '#FFEBEE', tint: '#EF5350', Icon: BriefcaseMedical, modal: null },
            ].map(({ title, desc, btn, bg, tint, Icon, modal }) => (
              <div
                key={title}
                className="rounded-[24px] bg-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.06)] flex items-center gap-4"
              >
                <div
                  className="w-[50px] h-[50px] rounded-[12px] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: bg, color: tint }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-[14px] font-bold text-[#2E2E5D]">{title}</p>
                  <p className="text-[10px] font-bold" style={{ color: tint }}>
                    {desc}
                  </p>
                  {btn && modal && (
                    <button
                      type="button"
                      onClick={() => setSelectedImg(modal)}
                      className="w-full h-8 rounded-[8px] text-white text-[11px] font-bold mt-1"
                      style={{ backgroundColor: tint }}
                    >
                      {btn}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <section className="space-y-4">
            <SectionTitle>Instant Relief Tools</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Support Brace', Icon: AccessibilityNew },
                { title: 'Gel Cold Pack', Icon: Snowflake },
              ].map(({ title, Icon }) => (
                <div
                  key={title}
                  className="h-[100px] rounded-[20px] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] p-3 flex flex-col items-center justify-center text-center gap-2"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F9F5FF] flex items-center justify-center text-[#9C27B0]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-[12px] font-bold text-[#2E2E5D]">{title}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <SectionTitle>Remedies &amp; Medications</SectionTitle>
            <div className="space-y-3">
              {[
                { title: 'Topical Gels Like Orthodox', subtitle: 'QUICK RELIEF', Icon: Pill },
                { title: 'Pain Relievers Like Ibuprofen and Naproxen', subtitle: 'ORAL RELIEF', Icon: ShieldCheck },
              ].map(({ title, subtitle, Icon }) => (
                <div
                  key={title}
                  className="rounded-[16px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#F9F5FF] flex items-center justify-center text-[#A033FF] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#2E2E5D]">{title}</p>
                    <p className="text-[10px] font-bold text-[#A033FF]">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="rounded-[24px] bg-[#F9F5FF] p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#9C27B0] flex items-center justify-center text-white">
              <Info className="w-5 h-5" />
            </div>
            <h2 className="text-[14px] font-bold text-[#7E22CE]">WHAT TO DO NOW</h2>
          </div>
          <div className="space-y-3">
            {[
              { Icon: ArrowUpToLine, text: 'Avoid reaching overhead' },
              { Icon: Bed, text: 'Sleep on your back' },
              { Icon: Scale, text: 'Keep shoulders relaxed' },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-4 text-[14px] font-medium text-[#4B5563]">
                <Icon className="w-5 h-5 text-[#A033FF] shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export function ReliefGuidePage() {
  const { area = 'knee' } = useParams<{ area: string }>()
  switch (area) {
    case 'hand-wrist':
      return <HandWristRelief />
    case 'hip-back':
      return <HipBackRelief />
    case 'shoulder':
      return <ShoulderRelief />
    case 'knee':
    default:
      return <KneeRelief />
  }
}
