export const env = {
  phpApiBaseUrl: import.meta.env.VITE_PHP_API_BASE_URL ?? '/php-api',
  profileImagesBaseUrl:
    import.meta.env.VITE_PROFILE_IMAGES_BASE_URL ?? '/elder-media/uploads/profile_images',
  yogaVideosBaseUrl:
    import.meta.env.VITE_YOGA_VIDEOS_BASE_URL ?? '/elder-media/yoga_videos',
  medscanApiBaseUrl: import.meta.env.VITE_MEDSCAN_API_BASE_URL ?? '/medscan-api',
} as const
