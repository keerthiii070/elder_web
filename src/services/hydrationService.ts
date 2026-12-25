import type {
  JuiceActionResponse,
  JuiceTodayResponse,
  WaterActionResponse,
  WaterGoalResponse,
  WaterHistoryResponse,
  WaterTodayResponse,
} from '../types/api'
import { phpApi } from './apiClient'

export const hydrationService = {
  async getWaterToday(email: string): Promise<WaterTodayResponse> {
    const { data } = await phpApi.post<WaterTodayResponse>('/get_water_today.php', { email })
    return data
  },

  async addWaterIntake(email: string, amount_ml: number): Promise<WaterActionResponse> {
    const { data } = await phpApi.post<WaterActionResponse>('/add_water_intake.php', {
      email,
      amount_ml,
    })
    return data
  },

  async removeWaterIntake(email: string): Promise<WaterActionResponse> {
    const { data } = await phpApi.post<WaterActionResponse>('/remove_water_intake.php', { email })
    return data
  },

  async setDailyWaterGoal(email: string, daily_target: number): Promise<WaterGoalResponse> {
    const { data } = await phpApi.post<WaterGoalResponse>('/set_daily_water_goal.php', {
      email,
      daily_target,
    })
    return data
  },

  async getWaterHistory(email: string, days = 7): Promise<WaterHistoryResponse> {
    const { data } = await phpApi.post<WaterHistoryResponse>('/get_water_history.php', {
      email,
      days,
    })
    return data
  },

  async getJuiceToday(email: string): Promise<JuiceTodayResponse> {
    const { data } = await phpApi.post<JuiceTodayResponse>('/get_juice_today.php', { email })
    return data
  },

  async addJuiceIntake(email: string, amount_ml: number): Promise<JuiceActionResponse> {
    const { data } = await phpApi.post<JuiceActionResponse>('/add_juice_intake.php', {
      email,
      amount_ml,
    })
    return data
  },

  async removeJuiceIntake(email: string, amount_ml: number): Promise<JuiceActionResponse> {
    const { data } = await phpApi.post<JuiceActionResponse>('/remove_juice_intake.php', {
      email,
      amount_ml,
    })
    return data
  },

  async getJuiceByDate(email: string, date: string): Promise<JuiceTodayResponse> {
    const { data } = await phpApi.post<JuiceTodayResponse>('/get_juice_by_date.php', {
      email,
      date,
    })
    return data
  },
}
