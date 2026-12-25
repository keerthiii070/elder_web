import { env } from './env'

/**
 * Resolves a stored profile_image filename (e.g. "profile_123.jpg") to a full browser URL.
 * Already-absolute URLs are returned unchanged.
 */
export function resolveProfileImageUrl(filename?: string | null): string | null {
  if (!filename || !filename.trim()) return null
  const trimmed = filename.trim()
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  const base = env.profileImagesBaseUrl.replace(/\/+$/, '')
  return `${base}/${encodeURIComponent(trimmed)}`
}

/**
 * Rewrites yoga video URLs returned by get_yoga_videos.php (which contains a hardcoded
 * LAN IP and folder name "elderease_api") so the browser streams from the configured
 * VITE_YOGA_VIDEOS_BASE_URL using the actual MP4 filename.
 */
export function resolveYogaVideoUrl(rawUrlOrFilename: string): string {
  const filename = rawUrlOrFilename.split('/').filter(Boolean).pop() ?? rawUrlOrFilename
  const base = env.yogaVideosBaseUrl.replace(/\/+$/, '')
  return `${base}/${encodeURIComponent(filename)}`
}
