import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  Info,
  Loader2,
  Search,
  X,
} from 'lucide-react'
import { useToast } from '../../components/ui'
import { aiService, getErrorMessage } from '../../services'
import type { MedScanPrediction } from '../../types/api'

export function MedScanPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [mode, setMode] = useState<'home' | 'camera' | 'preview' | 'analyzing' | 'result'>('home')
  const [ocrText, setOcrText] = useState('')
  const [pendingBlob, setPendingBlob] = useState<File | Blob | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [prediction, setPrediction] = useState<MedScanPrediction | null>(null)
  const [error, setError] = useState<string | null>(null)

  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop())
      if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const closeCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
  }

  const predict = async (text: string) => {
    const clean = text.trim()
    if (!clean) {
      showToast({ type: 'warning', title: 'Enter medicine name or scan a photo' })
      return
    }
    setError(null)
    setMode('analyzing')
    try {
      const res = await aiService.predictMedicine(clean)
      if (!res?.prediction) {
        setError('No prediction returned from server')
        setMode('camera')
        return
      }
      setPrediction(res.prediction)
      setMode('result')
    } catch (err) {
      setError(getErrorMessage(err))
      setMode('camera')
    }
  }

  const runOcrAndPredict = async (file: File | Blob) => {
    setError(null)
    setMode('analyzing')
    try {
      const { createWorker } = await import('tesseract.js')
      const worker = await createWorker('eng')
      const result = await worker.recognize(file)
      await worker.terminate()
      const text = result.data.text.replace(/\s+/g, ' ').trim()
      setOcrText(text)
      if (!text) {
        setError('Could not read text from image. Try typing the medicine name.')
        setMode('camera')
        return
      }
      await predict(text)
    } catch (err) {
      setError(`OCR Error: ${getErrorMessage(err)}`)
      setMode('camera')
    }
  }

  const openCamera = async () => {
    setMode('camera')
    setError(null)
    if (!navigator.mediaDevices?.getUserMedia) return
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      streamRef.current = stream
      window.setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream
      }, 100)
    } catch {
      // Fall back to gallery/manual input
    }
  }

  const capture = () => {
    const v = videoRef.current
    if (!v) return
    const c = document.createElement('canvas')
    c.width = v.videoWidth || 640
    c.height = v.videoHeight || 480
    c.getContext('2d')?.drawImage(v, 0, 0, c.width, c.height)
    closeCamera()
    c.toBlob((blob) => {
      if (!blob) return
      setPendingBlob(blob)
      setPreview(URL.createObjectURL(blob))
      setMode('preview')
    }, 'image/png')
  }

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    closeCamera()
    setPendingBlob(f)
    setPreview(URL.createObjectURL(f))
    setMode('preview')
  }

  if (mode === 'analyzing') {
    return (
      <div className="min-h-screen bg-black/80 flex flex-col items-center justify-center gap-4 text-white px-6 text-center">
        <Loader2 className="w-12 h-12 animate-spin text-[#6650A4]" />
        <p className="text-[18px] font-medium">Analyzing Medicine...</p>
      </div>
    )
  }

  if (mode === 'preview' && preview) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col justify-between p-6">
        <div className="flex-1 flex items-center justify-center">
          <img
            src={preview}
            alt="Medicine preview"
            className="max-h-[75vh] max-w-full object-contain rounded-[16px]"
          />
        </div>
        <div className="max-w-md w-full mx-auto flex items-center justify-around gap-4 pt-4">
          <button
            type="button"
            onClick={() => {
              setPendingBlob(null)
              setPreview(null)
              void openCamera()
            }}
            className="flex-1 h-12 rounded-full bg-[#6650A4] font-bold"
          >
            Retake
          </button>
          <button
            type="button"
            onClick={() => {
              if (pendingBlob) void runOcrAndPredict(pendingBlob)
            }}
            className="flex-1 h-12 rounded-full bg-[#6650A4] font-bold"
          >
            Confirm
          </button>
        </div>
      </div>
    )
  }

  if (mode === 'result' && prediction) {
    const cards: Array<[string, string]> = [
      ['Manufacturer', prediction.manufacturer],
      ['Composition', prediction.composition],
      ['Uses', prediction.uses],
      ['Side Effects', prediction.side_effects],
      [
        'Reviews',
        `Excellent: ${prediction.excellent_review}, Average: ${prediction.average_review}, Poor: ${prediction.poor_review}`,
      ],
      ['Prescription Required', prediction.prescription_required],
      ['Precautions', prediction.precautions],
      ['Storage', prediction.storage],
      ['Warnings', prediction.warnings],
      ['Category', prediction.category],
    ]

    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col pb-10">
        <header className="h-16 px-4 sm:px-8 flex items-center gap-3 bg-white border-b border-slate-200/70">
          <button
            type="button"
            onClick={() => setMode('home')}
            aria-label="Close"
            className="p-2 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5 text-[#1A1C1E]" />
          </button>
          <h1 className="text-[20px] font-bold text-[#1A1C1E]">Scan Result</h1>
        </header>

        <main className="max-w-5xl w-full mx-auto p-5 sm:p-8 space-y-5">
          <h2 className="text-[24px] font-bold text-[#1A1C1E]">{prediction.medicine_name}</h2>

          {preview && (
            <img
              src={preview}
              alt="Scanned medicine image"
              className="w-full max-h-[240px] object-cover rounded-[16px]"
            />
          )}

          <div className="grid md:grid-cols-2 gap-3">
            {cards.map(([title, text]) => (
              <div key={title} className="rounded-[12px] bg-white p-4 shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
                <p className="font-bold text-[15px] text-[#1A1C1E]">{title}</p>
                <p className="mt-1 text-[14px] text-gray-700 leading-relaxed">{text || 'N/A'}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setPendingBlob(null)
              setPreview(null)
              setPrediction(null)
              void openCamera()
            }}
            className="w-full h-12 rounded-full bg-[#6650A4] text-white font-bold"
          >
            Scan Another
          </button>
        </main>
      </div>
    )
  }

  if (mode === 'camera') {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col">
        <header className="h-16 px-4 sm:px-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              closeCamera()
              setMode('home')
            }}
            aria-label="Close"
            className="p-2 rounded-full hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </button>
          <span className="text-[16px]">Position medicine in frame</span>
          <div className="w-10" />
        </header>

        <div className="flex-1 max-w-5xl w-full mx-auto p-5 sm:p-8 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="relative rounded-[24px] overflow-hidden bg-black aspect-[4/3] flex items-center justify-center border border-white/15">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <div className="pointer-events-none absolute w-[240px] h-[240px] border-4 border-blue-500 rounded-[24px]" />
            </div>

            <div className="flex items-center justify-between px-4">
              <label className="w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer">
                <ImageIcon className="w-6 h-6" />
                <input type="file" accept="image/*" className="sr-only" onChange={onFile} />
              </label>

              <button
                type="button"
                onClick={capture}
                aria-label="Capture photo"
                className="w-20 h-20 rounded-full bg-white flex items-center justify-center"
              >
                <span className="w-16 h-16 rounded-full bg-blue-600" />
              </button>

              <div className="w-12" />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {error && (
              <p className="rounded-[14px] bg-red-500/20 border border-red-400/50 p-4 text-[13px] text-red-100">
                {error}
              </p>
            )}

            <div className="rounded-[24px] bg-white text-[#1A1C1E] p-6 space-y-4">
              <h2 className="text-[17px] font-bold">Search by Medicine Name</h2>
              <input
                value={ocrText}
                onChange={(e) => setOcrText(e.target.value)}
                placeholder="e.g., Augmentin 625"
                className="w-full h-12 px-4 rounded-[12px] border border-gray-300 text-[15px]"
              />
              <button
                type="button"
                onClick={() => void predict(ocrText)}
                className="w-full h-12 rounded-[12px] bg-[#6650A4] text-white font-bold flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" /> Identify Medicine
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FEF7FF] flex flex-col">
      <header className="px-4 sm:px-8 py-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="p-2 rounded-full hover:bg-[#F3E9FF]"
        >
          <ArrowLeft className="w-5 h-5 text-[#1A1C1E]" />
        </button>
        <img src="/drawables/medic.png" alt="MedScan Logo" className="w-10 h-10 object-contain" />
        <div>
          <h1 className="text-[20px] font-bold text-[#1A1C1E] leading-tight">MedScan</h1>
          <p className="text-[12px] text-gray-500">Identify medicines instantly</p>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-4 space-y-6 flex-1">
        <button
          type="button"
          onClick={() => void openCamera()}
          className="w-full rounded-[16px] bg-[#6650A4] hover:bg-[#574293] transition-colors text-white p-6 flex items-center gap-4 text-left shadow-sm"
        >
          <Camera className="w-12 h-12 shrink-0" />
          <div className="flex-1">
            <p className="text-[20px] font-bold">Scan Medicine</p>
            <p className="text-[14px] text-white/80">
              Take a photo of your medicine to get detailed information
            </p>
          </div>
          <ChevronRight className="w-6 h-6 shrink-0" />
        </button>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <section className="space-y-4">
            <h2 className="text-[20px] font-bold text-[#1A1C1E]">What you&apos;ll get</h2>
            <div className="space-y-4">
              {[
                {
                  Icon: FileText,
                  title: 'Medicine Name & Composition',
                  desc: 'Get the full name and chemical composition of the medicine.',
                },
                {
                  Icon: Info,
                  title: 'Side Effects',
                  desc: 'Understand the potential side effects and precautions.',
                },
                {
                  Icon: AlertTriangle,
                  title: 'Uses',
                  desc: 'Know what this medicine is used to treat.',
                },
              ].map(({ Icon, title, desc }) => (
                <div key={title} className="flex items-center gap-4">
                  <Icon className="w-8 h-8 text-[#6650A4] shrink-0" />
                  <div>
                    <p className="font-bold text-[16px] text-[#1A1C1E]">{title}</p>
                    <p className="text-[14px] text-gray-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[16px] bg-[#E7E0EC] p-4 space-y-4">
            <h2 className="text-[20px] font-bold text-[#1A1C1E]">How it works</h2>
            <div className="space-y-4">
              {[
                { n: '1', title: 'Take a Photo', desc: 'Ensure the medicine name is clear in the photo.' },
                { n: '2', title: 'Review Details', desc: "Get a summary of the medicine's information." },
                { n: '3', title: 'Save for Later', desc: 'Keep a history of your scanned medicines.' },
              ].map((step) => (
                <div key={step.n} className="flex items-center gap-4">
                  <span className="w-6 h-6 rounded-[4px] bg-[#1A1C1E] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                    {step.n}
                  </span>
                  <div>
                    <p className="font-semibold text-[15px] text-[#1A1C1E]">{step.title}</p>
                    <p className="text-[14px] text-gray-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <button
          type="button"
          onClick={() => void openCamera()}
          className="w-full h-12 rounded-[12px] bg-[#6650A4] hover:bg-[#574293] text-white text-[16px] font-semibold flex items-center justify-center gap-2"
        >
          <Camera className="w-5 h-5" />
          Scan Now
        </button>
      </main>
    </div>
  )
}
