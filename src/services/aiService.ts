import type { DietAiRequest, DietAiResponse, MedScanResponse } from '../types/api'
import { medscanApi, phpApi } from './apiClient'

export const aiService = {
  /** Gemini 2.5 Flash diet chat via existing PHP backend (10 messages/day quota) */
  async sendDietChat(payload: DietAiRequest): Promise<DietAiResponse> {
    const { data } = await phpApi.post<DietAiResponse>('/ai_diet_chat.php', payload)
    return data
  },

  /** Medicine prediction via existing Django ML backend (/api/predict-medicine/) */
  async predictMedicine(ocr_text: string): Promise<MedScanResponse> {
    const { data } = await medscanApi.post<MedScanResponse>('/predict-medicine/', {
      ocr_text,
    })
    return data
  },
}
