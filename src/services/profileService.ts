import type {
  BasicResponse,
  ElderProfileResponse,
  EmergencyContactResponse,
  PersonalizeRequest,
  PersonalizeResponse,
  SaveEmergencyContactRequest,
  UpdateEmergencyContactRequest,
  UpdateProfilePayload,
  UpdateProfileResponse,
} from '../types/api'
import { phpApi, toFormData, toUrlEncoded } from './apiClient'

export const profileService = {
  async getElderProfile(email: string): Promise<ElderProfileResponse> {
    const { data } = await phpApi.get<ElderProfileResponse>('/get_elder_profile.php', {
      params: { email },
    })
    return data
  },

  async savePersonalizeProfile(payload: PersonalizeRequest): Promise<PersonalizeResponse> {
    const { data } = await phpApi.post<PersonalizeResponse>(
      '/save_personalize_profile.php',
      payload,
    )
    return data
  },

  async updateElderProfile(payload: UpdateProfilePayload): Promise<UpdateProfileResponse> {
    const formData = toFormData({
      email: payload.email,
      full_name: payload.full_name,
      age: payload.age,
      weight_kg: payload.weight_kg,
      blood_group: payload.blood_group,
      health_conditions: payload.health_conditions,
      phone: payload.phone,
      profile_image: payload.profile_image ?? undefined,
    })

    const { data } = await phpApi.post<UpdateProfileResponse>(
      '/update_elder_profile.php',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      },
    )
    return data
  },

  async getEmergencyContact(email: string): Promise<EmergencyContactResponse> {
    const { data } = await phpApi.get<EmergencyContactResponse>('/get_emergency_contact.php', {
      params: { email },
    })
    return data
  },

  async saveEmergencyContact(payload: SaveEmergencyContactRequest): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/save_emergency_contact.php', payload)
    return data
  },

  async updateEmergencyContact(payload: UpdateEmergencyContactRequest): Promise<BasicResponse> {
    const formBody = toUrlEncoded({
      email: payload.email,
      contact_name: payload.contact_name,
      relationship: payload.relationship,
      contact_phone: payload.contact_phone,
      contact_email: payload.contact_email,
      contact_age: payload.contact_age,
    })

    const { data } = await phpApi.post<BasicResponse>(
      '/update_emergency_contact.php',
      formBody,
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      },
    )
    return data
  },
}
