import type {
  BloodPressureHistoryResponse,
  BloodPressureInput,
  BloodPressureSaveResponse,
  BloodPressureTrendsResponse,
  BmiHistoryResponse,
  BmiInput,
  BmiLatestResponse,
  BmiSaveResponse,
  HeartRateResponse,
} from '../types/api'
import { phpApi } from './apiClient'

export const vitalsService = {
  /* Blood Pressure (MySQL PHP endpoints) */
  async addBloodPressure(payload: BloodPressureInput): Promise<BloodPressureSaveResponse> {
    const { data } = await phpApi.post<BloodPressureSaveResponse>('/add_blood_pressure.php', payload)
    return data
  },

  async getBloodPressureHistory(email: string): Promise<BloodPressureHistoryResponse> {
    const { data } = await phpApi.post<BloodPressureHistoryResponse>('/get_blood_pressure.php', {
      email,
    })
    return data
  },

  async getBloodPressureTrends(email: string, days = 7): Promise<BloodPressureTrendsResponse> {
    const { data } = await phpApi.post<BloodPressureTrendsResponse>(
      '/get_blood_pressure_trends.php',
      { email, days },
    )
    return data
  },

  /* BMI */
  async addBmi(payload: BmiInput): Promise<BmiSaveResponse> {
    const { data } = await phpApi.post<BmiSaveResponse>('/add_bmi.php', payload)
    return data
  },

  async getBmiLatest(email: string): Promise<BmiLatestResponse> {
    const { data } = await phpApi.get<BmiLatestResponse>('/get_bmi_latest.php', {
      params: { email },
    })
    return data
  },

  async getBmiHistory(email: string): Promise<BmiHistoryResponse> {
    const { data } = await phpApi.get<BmiHistoryResponse>('/get_bmi_history.php', {
      params: { email },
    })
    return data
  },

  /* Heart Rate */
  async addHeartRate(email: string, bpm: number): Promise<HeartRateResponse> {
    const { data } = await phpApi.post<HeartRateResponse>('/add_heart_rate.php', { email, bpm })
    return data
  },

  async getHeartRateToday(email: string): Promise<HeartRateResponse> {
    const { data } = await phpApi.get<HeartRateResponse>('/get_heart_rate_today.php', {
      params: { email },
    })
    return data
  },

  /**
   * Note: existing get_heart_rate_history.php on the PHP server currently returns
   * the latest reading for today (same shape as get_heart_rate_today.php).
   */
  async getHeartRateHistory(email: string): Promise<HeartRateResponse> {
    const { data } = await phpApi.get<HeartRateResponse>('/get_heart_rate_history.php', {
      params: { email },
    })
    return data
  },
}
