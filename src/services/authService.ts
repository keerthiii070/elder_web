import type {
  BasicResponse,
  LoginRequest,
  LoginResponse,
  ResetPasswordRequest,
  SignupRequest,
  VerifyOtpRequest,
} from '../types/api'
import { phpApi } from './apiClient'

export const authService = {
  async login(payload: LoginRequest): Promise<LoginResponse> {
    const { data } = await phpApi.post<LoginResponse>('/login.php', payload)
    return data
  },

  async preSignup(email: string): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/preSignup.php', { email })
    return data
  },

  async sendEmailOtp(email: string): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/send_email_otp.php', { email })
    return data
  },

  async verifyEmailOtp(payload: VerifyOtpRequest): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/verify_email_otp.php', payload)
    return data
  },

  async signup(payload: SignupRequest): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/signup.php', payload)
    return data
  },

  async forgotPassword(email: string): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/forgot_password.php', { email })
    return data
  },

  async verifyOtp(payload: VerifyOtpRequest): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/verify_otp.php', payload)
    return data
  },

  async resetPassword(payload: ResetPasswordRequest): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/reset_password.php', payload)
    return data
  },

  async restoreAccount(payload: LoginRequest): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/restore_account.php', payload)
    return data
  },

  async softDeleteAccount(email: string): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/soft_delete_account.php', { email })
    return data
  },

  async logout(): Promise<BasicResponse> {
    const { data } = await phpApi.post<BasicResponse>('/logout.php')
    return data
  },
}
