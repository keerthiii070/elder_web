import { useNavigate, useParams } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import {
  AlzheimerDetailView,
  ArthritisDetailView,
  DiabetesDetailView,
  HeartDiseaseDetailView,
  HypertensionDetailView,
  OsteoporosisDetailView,
} from './ConditionDetailViews'
import {
  BPGuideView,
  CholesterolGuideView,
  GlucoseGuideView,
  LabTermsGuideView,
} from './AwarenessGuideViews'
import {
  CommonMistakesView,
  InteractionsView,
  SafeUsageGuideView,
  SideEffectsView,
} from './SafetyGuideViews'

export function MedicalGuideDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const slug = params['*'] ?? ''

  switch (slug) {
    case 'glucose':
      return <GlucoseGuideView />
    case 'bp':
      return <BPGuideView />
    case 'cholesterol':
      return <CholesterolGuideView />
    case 'lab-terms':
      return <LabTermsGuideView />
    case 'safe-usage':
      return <SafeUsageGuideView />
    case 'common-mistakes':
      return <CommonMistakesView />
    case 'interactions':
      return <InteractionsView />
    case 'side-effects':
      return <SideEffectsView />
    case 'conditions/arthritis':
      return <ArthritisDetailView />
    case 'conditions/hypertension':
      return <HypertensionDetailView />
    case 'conditions/diabetes':
      return <DiabetesDetailView />
    case 'conditions/heart-disease':
      return <HeartDiseaseDetailView />
    case 'conditions/osteoporosis':
      return <OsteoporosisDetailView />
    case 'conditions/alzheimer':
      return <AlzheimerDetailView />
    default:
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center gap-4">
          <AlertTriangle className="w-10 h-10 text-orange-500" />
          <p className="text-[18px] font-bold text-[#1A1C1E]">Guide not found</p>
          <button
            type="button"
            onClick={() => navigate('/medical-guides/awareness')}
            className="px-6 h-11 rounded-full bg-[#8E6CEF] text-white font-semibold"
          >
            Back
          </button>
        </div>
      )
  }
}
