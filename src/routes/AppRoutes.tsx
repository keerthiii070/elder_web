import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { PageLoader } from '../components/ui/PageLoader'
import { AppLayout } from '../layouts/AppLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { ProtectedRoute, PublicOnlyRoute } from './ProtectedRoute'

const SplashPage = lazy(() =>
  import('../pages/auth/SplashPage').then((m) => ({ default: m.SplashPage })),
)
const LoginPage = lazy(() =>
  import('../pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })),
)
const SignupPage = lazy(() =>
  import('../pages/auth/SignupPage').then((m) => ({ default: m.SignupPage })),
)
const ForgotPasswordPage = lazy(() =>
  import('../pages/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })),
)
const ResetPasswordPage = lazy(() =>
  import('../pages/auth/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })),
)
const RestoreAccountPage = lazy(() =>
  import('../pages/auth/RestoreAccountPage').then((m) => ({ default: m.RestoreAccountPage })),
)
const PersonalizePage = lazy(() =>
  import('../pages/auth/PersonalizePage').then((m) => ({ default: m.PersonalizePage })),
)
const EmergencyContactPage = lazy(() =>
  import('../pages/auth/EmergencyContactPage').then((m) => ({ default: m.EmergencyContactPage })),
)

const DashboardPage = lazy(() =>
  import('../pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
)
const WaterTrackerPage = lazy(() =>
  import('../pages/hydration/WaterTrackerPage').then((m) => ({ default: m.WaterTrackerPage })),
)
const JuiceTrackerPage = lazy(() =>
  import('../pages/hydration/JuiceTrackerPage').then((m) => ({ default: m.JuiceTrackerPage })),
)
const GentleYogaPage = lazy(() =>
  import('../pages/wellness/GentleYogaPage').then((m) => ({ default: m.GentleYogaPage })),
)
const PainLogPage = lazy(() =>
  import('../pages/wellness/PainLogPage').then((m) => ({ default: m.PainLogPage })),
)
const ReliefGuidePage = lazy(() =>
  import('../pages/wellness/ReliefGuidePage').then((m) => ({ default: m.ReliefGuidePage })),
)
const BloodPressurePage = lazy(() =>
  import('../pages/vitals/BloodPressurePage').then((m) => ({ default: m.BloodPressurePage })),
)
const BloodPressureHistoryPage = lazy(() =>
  import('../pages/vitals/BloodPressureHistoryPage').then((m) => ({
    default: m.BloodPressureHistoryPage,
  })),
)
const BloodPressureTrendsPage = lazy(() =>
  import('../pages/vitals/BloodPressureTrendsPage').then((m) => ({
    default: m.BloodPressureTrendsPage,
  })),
)
const HeartRatePage = lazy(() =>
  import('../pages/vitals/HeartRatePage').then((m) => ({ default: m.HeartRatePage })),
)
const BmiCalculatorPage = lazy(() =>
  import('../pages/vitals/BmiCalculatorPage').then((m) => ({ default: m.BmiCalculatorPage })),
)
const BmiResultPage = lazy(() =>
  import('../pages/vitals/BmiResultPage').then((m) => ({ default: m.BmiResultPage })),
)
const MedicalAwarenessPage = lazy(() =>
  import('../pages/guides/MedicalAwarenessPage').then((m) => ({
    default: m.MedicalAwarenessPage,
  })),
)
const MedicineSafetyPage = lazy(() =>
  import('../pages/guides/MedicineSafetyPage').then((m) => ({
    default: m.MedicineSafetyPage,
  })),
)
const MedicalConditionsPage = lazy(() =>
  import('../pages/guides/MedicalConditionsPage').then((m) => ({
    default: m.MedicalConditionsPage,
  })),
)
const MedicalGuideDetailPage = lazy(() =>
  import('../pages/guides/MedicalGuideDetailPage').then((m) => ({
    default: m.MedicalGuideDetailPage,
  })),
)
const NavigationHubPage = lazy(() =>
  import('../pages/guides/NavigationHubPage').then((m) => ({ default: m.NavigationHubPage })),
)
const EmergencyAssistPage = lazy(() =>
  import('../pages/emergency/EmergencyAssistPage').then((m) => ({
    default: m.EmergencyAssistPage,
  })),
)
const SosCountdownPage = lazy(() =>
  import('../pages/emergency/SosCountdownPage').then((m) => ({ default: m.SosCountdownPage })),
)
const ProfilePage = lazy(() =>
  import('../pages/account/ProfilePage').then((m) => ({ default: m.ProfilePage })),
)
const EditProfilePage = lazy(() =>
  import('../pages/account/EditProfilePage').then((m) => ({ default: m.EditProfilePage })),
)
const SettingsPage = lazy(() =>
  import('../pages/account/SettingsPage').then((m) => ({ default: m.SettingsPage })),
)
const DietPlannerPage = lazy(() =>
  import('../pages/ai/DietPlannerPage').then((m) => ({ default: m.DietPlannerPage })),
)
const MedScanPage = lazy(() =>
  import('../pages/ai/MedScanPage').then((m) => ({ default: m.MedScanPage })),
)

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Android Splash Start Screen */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<SplashPage />} />
          <Route path="/splash" element={<SplashPage />} />
        </Route>

        {/* Public Authentication Routes */}
        <Route element={<PublicOnlyRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/restore-account" element={<RestoreAccountPage />} />
          </Route>
        </Route>

        {/* Onboarding Routes (Protected) */}
        <Route element={<ProtectedRoute allowedRoles={['elder']} />}>
          <Route element={<AuthLayout />}>
            <Route path="/personalize" element={<PersonalizePage />} />
            <Route path="/emergency-contact" element={<EmergencyContactPage />} />
          </Route>
        </Route>

        {/* Authenticated Android App Screens */}
        <Route element={<ProtectedRoute allowedRoles={['elder']} />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Hydration */}
            <Route path="/hydration/water" element={<WaterTrackerPage />} />
            <Route path="/hydration/juice" element={<JuiceTrackerPage />} />

            {/* Vitals & Wellness */}
            <Route path="/vitals/blood-pressure" element={<BloodPressurePage />} />
            <Route path="/vitals/blood-pressure/history" element={<BloodPressureHistoryPage />} />
            <Route path="/vitals/blood-pressure/trends" element={<BloodPressureTrendsPage />} />
            <Route path="/vitals/heart-rate" element={<HeartRatePage />} />
            <Route path="/vitals/bmi" element={<BmiCalculatorPage />} />
            <Route path="/vitals/bmi/result" element={<BmiResultPage />} />
            <Route path="/pain-log" element={<PainLogPage />} />
            <Route path="/relief/:area" element={<ReliefGuidePage />} />
            <Route path="/yoga" element={<GentleYogaPage />} />

            {/* Medical & Cautions */}
            <Route path="/medical-guides" element={<MedicalAwarenessPage />} />
            <Route path="/medical-guides/awareness" element={<MedicalAwarenessPage />} />
            <Route path="/medical-guides/medicine-safety" element={<MedicineSafetyPage />} />
            <Route path="/medical-guides/conditions" element={<MedicalConditionsPage />} />
            <Route path="/medical-guides/*" element={<MedicalGuideDetailPage />} />
            <Route path="/navigation-hub" element={<NavigationHubPage />} />

            {/* AI Diet & MedScan */}
            <Route path="/diet-planner" element={<DietPlannerPage />} />
            <Route path="/medscan" element={<MedScanPage />} />

            {/* Emergency & SOS */}
            <Route path="/emergency" element={<EmergencyAssistPage />} />
            <Route path="/emergency/sos" element={<SosCountdownPage />} />

            {/* Account */}
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/edit" element={<EditProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
