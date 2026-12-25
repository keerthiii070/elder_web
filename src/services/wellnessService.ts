import type {
  BasicResponse,
  PainHistoryResponse,
  PainLogInput,
  PainSaveResponse,
  PainTodayResponse,
  YogaHistoryResponse,
  YogaLogInput,
  YogaTodayResponse,
  YogaVideosResponse,
} from '../types/api'
import { resolveYogaVideoUrl } from '../utils/media'
import { phpApi } from './apiClient'

export const wellnessService = {
  /* Pain Logs */
  async savePainLog(payload: PainLogInput): Promise<PainSaveResponse> {
    const { data } = await phpApi.post<PainSaveResponse>('/save_pain_log.php', payload)
    return data
  },

  async getPainToday(email: string): Promise<PainTodayResponse> {
    const { data } = await phpApi.get<PainTodayResponse>('/get_pain_today.php', {
      params: { email },
    })
    return data
  },

  async getPainHistory(email: string): Promise<PainHistoryResponse> {
    const { data } = await phpApi.get<PainHistoryResponse>('/get_pain_history.php', {
      params: { email },
    })
    return data
  },

  /* Gentle Yoga */
  async getYogaVideos(): Promise<YogaVideosResponse> {
    const { data } = await phpApi.get<YogaVideosResponse>('/get_yoga_videos.php')
    return {
      ...data,
      videos: (data.videos ?? []).map((video) => ({
        ...video,
        video_url: resolveYogaVideoUrl(video.video_url),
      })),
    }
  },

  async saveYogaLog(payload: YogaLogInput): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/save_yoga_log.php', payload)
    return data
  },

  async getYogaToday(email: string): Promise<YogaTodayResponse> {
    const { data } = await phpApi.get<YogaTodayResponse>('/get_yoga_today.php', {
      params: { email },
    })
    return data
  },

  async getYogaHistory(email: string): Promise<YogaHistoryResponse> {
    const { data } = await phpApi.get<YogaHistoryResponse>('/get_yoga_history.php', {
      params: { email },
    })
    return data
  },

  /* Emergency Trigger Log */
  async logEmergencyTrigger(
    email: string,
    latitude: number | null,
    longitude: number | null,
  ): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/log_emergency_trigger.php', {
      email,
      latitude,
      longitude,
    })
    return data
  },
}
