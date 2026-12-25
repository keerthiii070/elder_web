/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PHP_API_BASE_URL: string
  readonly VITE_PROFILE_IMAGES_BASE_URL: string
  readonly VITE_YOGA_VIDEOS_BASE_URL: string
  readonly VITE_MEDSCAN_API_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
