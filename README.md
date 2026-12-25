# ElderEase Web Application

React + Vite + TypeScript web application converted from the existing **ElderEase** Kotlin/Jetpack Compose Android app. It shares the **existing PHP REST APIs, MySQL database (`elder_ease`), and Django MedScan ML backend** without modifying backend contracts or duplicating business logic.

---

## 1. Project Overview

ElderEase is a senior-friendly health and wellness portal designed with calm colors, generous touch targets, clear typography, and accessible layouts across desktop, tablet, and mobile browsers. Existing Android users can sign in with the exact same account and database records.

**Workspace Components:**
- **Web App (this project):** `c:\xampp\elderease_web`
- **Android Reference App:** `c:\Users\kisho\.android\Elderease` (untouched)
- **PHP Backend:** `c:\xampp\htdocs\elder_ease` (untouched)
- **Django MedScan ML Backend:** `c:\xampp\htdocs\medicine_predictionn\medicine_ai` (untouched)

---

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 6, TypeScript 5.8, Tailwind CSS 4 (`@tailwindcss/vite`), React Router DOM 7, Axios, Lucide React |
| **Client-Side OCR** | `tesseract.js` (dynamically imported only when scanning an image in MedScan AI) |
| **Backend API** | Existing PHP procedural + `mysqli` REST APIs, PHPMailer 7 (XAMPP Apache) |
| **Database** | Existing MySQL database: `elder_ease` (11 tables) |
| **AI & ML Backends** | Gemini 2.5 Flash (via `ai_diet_chat.php`, 10/day quota) · Django 6 + DRF + scikit-learn (`TfidfVectorizer` + cosine `NearestNeighbors` on `Medicine_Details.csv`) |

---

## 3. System Architecture

```text
Existing ElderEase Android App ──┐
                                 ├──► Existing PHP REST APIs (http://localhost/elder_ease/) ──► MySQL (elder_ease)
New ElderEase React + Vite App ──┤        └─► Gemini 2.5 Flash (via ai_diet_chat.php)
                                 └──► Existing Django MedScan ML API (http://127.0.0.1:8000/api/predict-medicine/)
```

During local development, `vite.config.ts` proxies requests so the existing PHP and Django backends do **not** require CORS header changes:
- `/php-api/*` → `http://localhost/elder_ease/*`
- `/elder-media/*` → `http://localhost/elder_ease/*` (profile images and yoga MP4 videos)
- `/medscan-api/*` → `http://127.0.0.1:8000/api/*`

---

## 4. Folder Structure

```text
elderease_web/
├── .env / .env.example          # Environment configuration
├── index.html                   # App metadata & Google Fonts
├── vite.config.ts               # Vite proxy rules & vendor chunking
├── package.json
└── src/
    ├── components/
    │   ├── charts/              # MiniBarChart, MiniLineChart (SVG)
    │   ├── layout/              # Sidebar, Navbar, MobileBottomNav, PageHeader
    │   ├── ui/                  # Button, Input, Select, TextArea, Card, StatCard, Badge,
    │   │                        # Table, Dialog, ConfirmDialog, Skeleton, EmptyState, Toast, PageLoader
    │   └── ErrorBoundary.tsx
    ├── hooks/                   # useAuth, useDebounce
    ├── layouts/                 # AppLayout, AuthLayout
    ├── pages/
    │   ├── account/             # ProfilePage, EditProfilePage, SettingsPage
    │   ├── ai/                  # DietPlannerPage, MedScanPage
    │   ├── auth/                # Login, Signup (OTP), ForgotPassword, ResetPassword,
    │   │                        # RestoreAccount, Personalize, EmergencyContact
    │   ├── emergency/           # EmergencyAssistPage, SosCountdownPage
    │   ├── guides/              # MedicalGuidesHubPage, MedicalGuideDetailPage,
    │   │                        # medicalGuidesData, NavigationHubPage
    │   ├── hydration/           # WaterTrackerPage, JuiceTrackerPage
    │   ├── vitals/              # BloodPressure, History, Trends, HeartRate, BmiCalculator, BmiResult
    │   ├── wellness/            # PainLog, ReliefGuide, GentleYoga, MedicineReminders, TakeWalk
    │   ├── DashboardPage.tsx
    │   └── DesignSystemPage.tsx
    ├── routes/                  # AppRoutes (lazy-loaded), ProtectedRoute, navConfig
    ├── services/                # apiClient, authService, profileService, hydrationService,
    │                            # vitalsService, wellnessService, aiService
    ├── store/                   # AuthContext
    ├── types/                   # api.ts DTO interfaces
    ├── utils/                   # cn, env, media URL resolvers, session storage
    ├── index.css                # Tailwind v4 theme tokens & reduced-motion rules
    └── main.tsx
```

---

## 5. Android & Web Feature Comparison

| Feature | Android App | React Web App | Sync / Storage |
|---|---|---|---|
| Login / Signup (Email OTP) / Forgot & Reset / Restore | PHP APIs | Full parity | Shared MySQL `users` |
| Onboarding (Personalize + Emergency Contact) | PHP APIs | Full parity | Shared MySQL `users`, `emergency_contacts` |
| Home Dashboard | Compose + mixed local/API | Responsive live dashboard | Shared MySQL APIs |
| Profile View / Edit + Photo Upload | Multipart PHP | Full parity (`uploads/profile_images/`) | Shared MySQL + disk |
| Settings (Notifications, Soft Delete, Logout) | PHP APIs | Full parity + Web Notification API | Shared MySQL |
| Water Intake + Daily Goal + History | PHP APIs | Full parity + 7/14/30d chart | Shared MySQL `water_intake` |
| Juice Intake + By-Date Lookup | PHP APIs | Full parity (400 ml limit) | Shared MySQL `juice_intake` |
| Blood Pressure (Log, History, Trends) | Local Room SQLite | Wired to PHP MySQL APIs | MySQL `blood_pressure` *(see §11)* |
| Heart Rate (Log, Today) | Local SharedPreferences | Wired to PHP MySQL APIs | MySQL `heart_rate` *(see §11)* |
| BMI Calculator, Result & History | Compose screen | Wired to PHP MySQL APIs | MySQL `bmi_records` |
| Pain Log & 4 Relief Guides | Compose screen | Wired to PHP MySQL APIs | MySQL `pain_logs` + static guides |
| Gentle Yoga (10 Videos + Logs) | ExoPlayer (hardcoded IP) | HTML5 `<video>` (URL rewritten) + logs | MySQL `yoga_logs` + `yoga_videos/*.mp4` |
| AI Diet Planner & Chat | Gemini via `ai_diet_chat.php` | Full parity + quota badge + retry | MySQL `ai_chat_history` |
| MedScan AI | CameraX + ML Kit + Django | Upload / Webcam + `tesseract.js` OCR + text search | Django `/api/predict-medicine/` |
| Medicine Reminders | Local alarms | CRUD in `localStorage` + Web Notifications | Browser-local *(no PHP table)* |
| Take a Walk | Hardware step sensor | Web walk duration timer | Browser-local *(no pedometer API)* |
| Medical Guides (14 guides) & Healthcare Hub | Static Compose screens | Searchable library (debounced) + external links | Static / external portals |
| Emergency Assist & SOS | Call, WhatsApp, GPS, shake/power btn | Cancelable SOS, GPS, `tel:`, WhatsApp, `log_emergency_trigger.php` | MySQL `emergency_logs` *(no hw triggers)* |

---

## 6. API Integration Documentation

All HTTP clients live in `src/services/apiClient.ts` (`phpApi`: 15s timeout, `medscanApi`: 30s timeout). Errors are normalized into `ApiError` with friendly user messages and `401` session-expiry handling.

- **Auth (`authService.ts`):** `POST login.php`, `preSignup.php`, `send_email_otp.php`, `verify_email_otp.php`, `signup.php`, `forgot_password.php`, `verify_otp.php`, `reset_password.php`, `restore_account.php`, `soft_delete_account.php`, `logout.php`
- **Profile (`profileService.ts`):** `GET get_elder_profile.php`, `POST save_personalize_profile.php`, `POST update_elder_profile.php` (`multipart/form-data`), `GET get_emergency_contact.php`, `POST save_emergency_contact.php`, `POST update_emergency_contact.php` (`x-www-form-urlencoded`)
- **Hydration (`hydrationService.ts`):** `POST get_water_today.php`, `add_water_intake.php`, `remove_water_intake.php`, `set_daily_water_goal.php`, `get_water_history.php`, `get_juice_today.php`, `add_juice_intake.php`, `remove_juice_intake.php`, `get_juice_by_date.php`
- **Vitals (`vitalsService.ts`):** `POST add_blood_pressure.php`, `get_blood_pressure.php`, `get_blood_pressure_trends.php`, `add_bmi.php`, `GET get_bmi_latest.php`, `get_bmi_history.php`, `POST add_heart_rate.php`, `GET get_heart_rate_today.php`, `get_heart_rate_history.php`
- **Wellness (`wellnessService.ts`):** `POST save_pain_log.php`, `GET get_pain_today.php`, `get_pain_history.php`, `GET get_yoga_videos.php`, `POST save_yoga_log.php`, `GET get_yoga_today.php`, `get_yoga_history.php`, `POST log_emergency_trigger.php`
- **AI / ML (`aiService.ts`):** `POST ai_diet_chat.php`, `POST /api/predict-medicine/` (Django)

**Excluded 0-byte PHP stubs:** `add_pain_log.php`, `add_yoga_session.php`, `get_guides.php`, `get_heart_rate.php`, `send_sos.php`.

---

## 7. Database Integration Overview

Connects exclusively through the existing PHP backend to MySQL database `elder_ease` (11 tables verified present):
`users`, `emergency_contacts`, `emergency_logs`, `water_intake`, `juice_intake`, `blood_pressure`, `bmi_records`, `heart_rate`, `pain_logs`, `yoga_logs`, `ai_chat_history`.

No database credentials, SQL files, or duplicate backend logic exist inside `elderease_web`.

---

## 8. AI, SLM & RAG Integration Details

- **AI Diet Assistant:** Uses the existing PHP endpoint `ai_diet_chat.php`, which calls **Gemini 2.5 Flash** server-side using the user's profile, latest BMI record, and recent `ai_chat_history` rows (enforcing a **10 messages/day** limit). Zero AI API keys exist in the frontend.
- **MedScan AI / ML:** Uses the existing Django endpoint `POST /api/predict-medicine/` backed by `Medicine_Details.csv`, `medicine_model.pkl`, and `vectorizer.pkl` (exact longest-substring match first, falling back to TF-IDF cosine `NearestNeighbors`). The web client adds image upload/webcam capture with client-side OCR via `tesseract.js` so no backend changes are required.
- **SLM / RAG:** The existing ElderEase codebase does not include a separate local SLM or vector RAG pipeline; none was invented.

---

## 9. Installation & Execution Instructions

### Prerequisites
- Node.js `v20+` and npm
- XAMPP with **Apache** and **MySQL** running (`elder_ease` database imported, PHP files in `c:\xampp\htdocs\elder_ease`)
- Python 3.12 (or compatible Python 3.x) with Django ML packages for MedScan

### Run Web App (Development)
```powershell
cd c:\xampp\elderease_web
npm install
npm run dev
```
Open `http://localhost:5173/`.

### Run MedScan Django Backend (for `/medscan`)
The existing `env_old/` folder points to a missing Python 3.12 path. Create a working virtual environment and start the server on port `8000`:
```powershell
cd c:\xampp\htdocs\medicine_predictionn\medicine_ai
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install django djangorestframework pandas scikit-learn joblib
python manage.py runserver 8000
```

---

## 10. Environment Variable Configuration

Copy `.env.example` to `.env` if needed.

| Variable | Dev Value (Vite Proxy) | Production Example |
|---|---|---|
| `VITE_PHP_API_BASE_URL` | `/php-api` | `https://your-domain/elder_ease` |
| `VITE_PROFILE_IMAGES_BASE_URL` | `/elder-media/uploads/profile_images` | `https://your-domain/elder_ease/uploads/profile_images` |
| `VITE_YOGA_VIDEOS_BASE_URL` | `/elder-media/yoga_videos` | `https://your-domain/elder_ease/yoga_videos` |
| `VITE_MEDSCAN_API_BASE_URL` | `/medscan-api` | `https://your-domain/medscan/api` |

> Never put database passwords, SMTP credentials, or Gemini API keys into `VITE_*` variables — Vite bundles them into client-side JavaScript.

---

## 11. Production Deployment Instructions

1. Configure `.env` with your production API/media URLs (same-origin reverse proxy recommended to avoid CORS changes on PHP/Django).
2. Build the static bundle:
   ```powershell
   npm run build
   ```
3. Serve the contents of `dist/` from Apache/Nginx with SPA history fallback (redirect unknown paths to `/index.html`).
4. Ensure HTTPS is enabled in production (required for browser Geolocation, Webcam capture in MedScan, and Web Notifications).

---

## 12. Testing & Verification Report

### Verified
- **TypeScript & Build:** `npx tsc --noEmit` and `npm run build` pass with **0 errors and 0 warnings**.
- **Code Splitting:** All 26 routes are lazy-loaded via `React.lazy()`. Largest JS chunk is `256.29 kB` (`78.44 kB` gzip); `tesseract.js` splits into `15.95 kB` loaded on demand.
- **Route Smoke Checks:** `/login`, `/signup`, `/dashboard`, `/hydration/water`, `/vitals/blood-pressure`, `/diet-planner`, `/medscan`, `/medical-guides`, `/emergency`, `/profile` all return `HTTP 200` from the Vite dev server.
- **API File Audit:** All 44 PHP endpoints called by web services exist and are non-empty; all 24 Android `ApiService.kt` endpoints are matched.
- **Live Read-Only Proxy → PHP → MySQL Checks:** Verified 15/16 probe calls return clean JSON and existing active user reads (`get_water_today`, `get_elder_profile`, `get_emergency_contact`, `get_water_history`) return `200` valid JSON with expected keys.
- **Media Streaming:** `yoga1.mp4` (`200 video/mp4`) and uploaded profile JPEG (`200 image/jpeg`) verified through `/elder-media/`.
- **Security & Cleanliness Audit:** Zero duplicate backend/DB files, zero exposed API keys/SMTP credentials, zero `TODO`/`FIXME`/mock data hits in `src/`.

### Not Yet Verified Automatically (Manual Checks Needed)
- Interactive web↔Android **write** round-trip using a dedicated test account (skipped to avoid modifying real user records).
- Live `ai_diet_chat.php` Gemini reply (skipped to avoid consuming a real user's 10/day quota).
- Live Django MedScan `/api/predict-medicine/` call (requires recreating the Python venv inside `medicine_ai`).
- Automated visual/browser E2E click tests across desktop/tablet/mobile viewports.

---

## 13. Known Limitations

1. **Android vs Web BP / Heart Rate storage gap:** Android saves BP in local Room SQLite and HR in SharedPreferences; Web saves to the existing PHP MySQL tables. Cross-platform BP/HR sync requires updating Android to call those PHP endpoints.
2. **`get_water_today.php` null-row warning:** When called with an email not present in `users`, PHP emits an HTML warning before JSON. Registered accounts return clean JSON.
3. **`get_heart_rate_history.php`:** Returns today's latest single reading only (not a multi-day list).
4. **`get_yoga_videos.php` hardcoded LAN URL:** Returns `http://192.168.31.194/elderease_api/yoga_videos/...`; resolved safely in the web client via `resolveYogaVideoUrl()`.
5. **No GET endpoint for AI chat history:** The web chat view caches recent messages per user in `localStorage`; MySQL continues to store conversation context server-side for Gemini.
6. **Hardware/browser-only Android features:** Pedometer step counter, 3× power-button SOS trigger, and shake detector are not available in desktop browsers.
7. **Django `env_old/` venv:** References a missing Python 3.12 installation path and must be recreated before running MedScan live.
