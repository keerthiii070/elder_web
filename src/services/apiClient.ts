import axios, { AxiosError, type AxiosInstance } from 'axios'
import { env } from '../utils/env'
import { dispatchSessionExpired } from '../utils/session'

export class ApiError extends Error {
  statusCode?: number
  isNetworkError: boolean

  constructor(message: string, statusCode?: number, isNetworkError = false) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.isNetworkError = isNetworkError
  }
}

function normalizeAxiosError(error: AxiosError<{ message?: string; error?: string }>): ApiError {
  if (error.code === 'ECONNABORTED') {
    return new ApiError('The server took too long to respond. Please try again.', undefined, true)
  }

  if (!error.response) {
    return new ApiError(
      'Unable to reach the server. Please verify that XAMPP Apache / MySQL (or the MedScan server) is running.',
      undefined,
      true,
    )
  }

  const { status, data } = error.response

  if (status === 401) {
    dispatchSessionExpired()
    return new ApiError('Your session has expired. Please sign in again.', 401)
  }

  const backendMessage =
    typeof data === 'object' && data !== null ? data.message || data.error : undefined

  if (status === 502 || status === 503 || status === 504) {
    return new ApiError(
      'Backend service is currently unavailable. Please start the local server and retry.',
      status,
      true,
    )
  }

  return new ApiError(
    backendMessage || `Request failed with status ${status}.`,
    status,
    false,
  )
}

function attachInterceptors(instance: AxiosInstance): AxiosInstance {
  instance.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (axios.isAxiosError(error)) {
        return Promise.reject(
          normalizeAxiosError(error as AxiosError<{ message?: string; error?: string }>),
        )
      }
      return Promise.reject(new ApiError('An unexpected error occurred.'))
    },
  )
  return instance
}

/** Centralized Axios client for the existing PHP REST APIs (c:/xampp/htdocs/elder_ease) */
export const phpApi = attachInterceptors(
  axios.create({
    baseURL: env.phpApiBaseUrl,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  }),
)

/** Centralized Axios client for the existing Django MedScan AI/ML backend */
export const medscanApi = attachInterceptors(
  axios.create({
    baseURL: env.medscanApiBaseUrl,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  }),
)

/** Converts a plain object to application/x-www-form-urlencoded body (used by update_emergency_contact.php) */
export function toUrlEncoded(fields: Record<string, string | number | undefined | null>): URLSearchParams {
  const params = new URLSearchParams()
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value))
    }
  })
  return params
}

/** Converts fields (including optional File values) to multipart FormData (used by update_elder_profile.php) */
export function toFormData(
  fields: Record<string, string | number | File | undefined | null>,
): FormData {
  const form = new FormData()
  Object.entries(fields).forEach(([key, value]) => {
    if (value === undefined || value === null) return
    if (value instanceof File) {
      form.append(key, value)
    } else {
      form.append(key, String(value))
    }
  })
  return form
}

/** Extracts a safe, user-friendly error message from any thrown error */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message
  if (error instanceof Error) return error.message
  return 'Something went wrong. Please try again.'
}
