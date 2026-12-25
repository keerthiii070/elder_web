/* ================= COMMON ================= */
export interface BasicResponse {
  status: boolean
  message?: string
  error?: string
}

/* ================= AUTH ================= */
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse extends BasicResponse {
  name?: string
}

export interface SignupRequest {
  fullName: string
  email: string
  phoneNumber: string
  age: string
  password: string
  confirmPassword: string
}

export interface VerifyOtpRequest {
  email: string
  otp: string
}

export interface ResetPasswordRequest {
  email: string
  password: string
}

/* ================= PROFILE & EMERGENCY ================= */
export interface ElderProfile {
  full_name: string | null
  email: string | null
  phone: string | null
  age: number | null
  weight_kg: number | null
  height_cm: number | null
  bmi: number | null
  blood_group: string | null
  health_conditions: string | null
  profile_image: string | null
}

export interface ElderProfileResponse extends BasicResponse {
  profile?: ElderProfile | null
}

export interface PersonalizeRequest {
  email: string
  full_name: string
  age: number
  conditions: string
  blood_group: string
  weight_kg: number
  height_cm: number
}

export interface PersonalizeResponse extends BasicResponse {
  bmi?: number
}

export interface UpdateProfilePayload {
  email: string
  full_name?: string
  age?: number | string
  weight_kg?: number | string
  blood_group?: string
  health_conditions?: string
  phone?: string
  profile_image?: File | null
}

export interface UpdateProfileResponse extends BasicResponse {
  rows?: number
  new_image?: string
}

export interface EmergencyContact {
  contact_name: string | null
  relationship: string | null
  contact_phone: string | null
  contact_email: string | null
  contact_age: number | null
}

export interface EmergencyContactResponse extends BasicResponse {
  data?: EmergencyContact | null
}

export interface SaveEmergencyContactRequest {
  user_email: string
  contact_name: string
  relationship: string
  contact_phone: string
  contact_email: string
  contact_age: number
}

export interface UpdateEmergencyContactRequest {
  email: string
  contact_name: string
  relationship: string
  contact_phone: string
  contact_email: string
  contact_age: number
}

/* ================= HYDRATION ================= */
export interface WaterTodayResponse extends BasicResponse {
  todayTotal: number
  dailyTarget: number
}

export interface WaterActionResponse extends BasicResponse {
  added?: number
  removed?: number
  dailyGoal?: number
  todayTotal: number
  remaining?: number
  time?: string
}

export interface WaterGoalResponse extends BasicResponse {
  dailyTarget?: number
}

export interface WaterHistoryEntry {
  date: string
  total_ml: number
}

export interface WaterHistoryResponse extends BasicResponse {
  days: number
  history: WaterHistoryEntry[]
}

export interface JuiceTodayResponse extends BasicResponse {
  todayTotal: number
  dailyLimit: number
  remaining: number
  date: string
}

export interface JuiceActionResponse extends BasicResponse {
  added?: number
  removed?: number
  todayTotal: number
  dailyLimit?: number
  remaining?: number
  time?: string
}

/* ================= VITALS ================= */
export interface BloodPressureInput {
  email: string
  systolic: number
  diastolic: number
  pulse: number
}

export interface BloodPressureRecord {
  systolic: number
  diastolic: number
  pulse: number
  timestamp: number
}

export interface BloodPressureSaveResponse extends BasicResponse {
  data?: {
    systolic: number
    diastolic: number
    pulse: number
    date: string
    time: string
  }
}

export interface BloodPressureHistoryResponse extends BasicResponse {
  records: BloodPressureRecord[]
}

export interface BloodPressureTrendsResponse extends BasicResponse {
  days: number
  records: BloodPressureRecord[]
}

export interface BmiInput {
  email: string
  gender: string
  age: number
  height_cm: number
  weight_kg: number
}

export interface BmiSaveResponse extends BasicResponse {
  bmi: number
  category: string
  age: number
}

export interface BmiRecord {
  bmi: number | string
  category: string
  age?: number
  height_cm: number | string
  weight_kg: number | string
  created_at: string
}

export interface BmiLatestResponse extends BasicResponse {
  data: BmiRecord | null
}

export interface BmiHistoryResponse extends BasicResponse {
  history: BmiRecord[]
}

export interface HeartRateReading {
  bpm: number
  status: 'LOW' | 'HEALTHY' | 'HIGH' | string
  time: string
  date?: string
}

export interface HeartRateHistoryRecord {
  id?: number
  bpm: number
  status: 'LOW' | 'HEALTHY' | 'HIGH' | string
  date: string
  time: string
  timestamp: number
}

export interface HeartRateResponse extends BasicResponse {
  data: HeartRateReading | null
  records?: HeartRateHistoryRecord[]
}

/* ================= PAIN & YOGA ================= */
export interface PainLogInput {
  email: string
  pain_area: string
  pain_points: string[]
  stiffness_minutes: string
  pain_severity: number
  pain_level: string
}

export interface PainLogEntry {
  id: number
  pain_area: string
  pain_points: string[]
  stiffness_minutes: string
  pain_severity: number
  pain_level: string
  created_at: string
}

export interface PainSaveResponse extends BasicResponse {
  id?: number
}

export interface PainTodayResponse extends BasicResponse {
  data: PainLogEntry | null
}

export interface PainHistoryResponse extends BasicResponse {
  count: number
  logs: PainLogEntry[]
}

export interface YogaVideo {
  id: number
  title: string
  video_url: string
}

export interface YogaVideosResponse extends BasicResponse {
  videos: YogaVideo[]
}

export interface YogaLogInput {
  email: string
  pose_id: number
  pose_title: string
  duration_minutes: number
}

export interface YogaTodayPose {
  pose_id: number
  pose_title: string
  duration_minutes: number
  created_at: string
}

export interface YogaTodayResponse extends BasicResponse {
  date: string
  poses_completed: number
  total_minutes: number
  poses: YogaTodayPose[]
}

export interface YogaHistoryDay {
  date: string
  total_minutes: number
  poses: Array<{
    pose_id: number
    pose_title: string
    duration_minutes: number
    time: string
  }>
}

export interface YogaHistoryResponse extends BasicResponse {
  count: number
  history: YogaHistoryDay[]
}

/* ================= AI DIET & MEDSCAN ================= */
export interface DietAiRequest {
  email: string
  prompt: string
}

export interface DietAiResponse extends BasicResponse {
  reply?: string
  remaining_today?: number
}

export interface MedScanPrediction {
  medicine_name: string
  composition: string
  uses: string
  side_effects: string
  manufacturer: string
  excellent_review: number
  average_review: number
  poor_review: number
  precautions: string
  storage: string
  prescription_required: string
  warnings: string
  category: string
  match_type: 'exact_best' | 'similarity' | string
  confidence: number
}

export interface MedScanResponse {
  ocr_input: string
  prediction: MedScanPrediction
}
