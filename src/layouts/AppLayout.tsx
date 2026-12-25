import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity,
  BarChart3,
  BookOpen,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Citrus,
  Droplets,
  Heart,
  Hospital,
  LogOut,
  Menu,
  Pill,
  Settings,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { BottomNavBar } from '../components/layout/BottomNavBar'
import { useAuth } from '../hooks/useAuth'
import { resolveProfileImageUrl } from '../utils/media'

interface NavEntry {
  label: string
  to: string
  img?: string
  icon?: typeof Activity
  emergency?: boolean
}

const navSections: Array<{ title: string; items: NavEntry[] }> = [
  {
    title: 'Main',
    items: [
      { label: 'Home', to: '/dashboard', img: '/drawables/homeicon.png' },
      { label: 'Diet Planner', to: '/diet-planner', img: '/drawables/dietrem.png' },
      { label: 'MedScan', to: '/medscan', img: '/drawables/navmed.png' },
      { label: 'SOS', to: '/emergency', img: '/drawables/sosicon.png', emergency: true },
    ],
  },
  {
    title: 'Hydration & Wellness',
    items: [
      { label: 'Water Intake', to: '/hydration/water', icon: Droplets },
      { label: 'Juice Reminder', to: '/hydration/juice', icon: Citrus },
      { label: 'Blood Pressure', to: '/vitals/blood-pressure', icon: Activity },
      { label: 'Heart Rate', to: '/vitals/heart-rate', icon: Heart },
      { label: 'BMI Calculator', to: '/vitals/bmi', icon: Calculator },
      { label: 'Pain Log', to: '/pain-log', icon: Pill },
      { label: 'Gentle Yoga', to: '/yoga', icon: Sparkles },
    ],
  },
  {
    title: 'Medical & Cautions',
    items: [
      { label: 'Medical Reports', to: '/medical-guides/awareness', icon: BarChart3 },
      { label: 'Health Conditions', to: '/medical-guides/conditions', icon: BookOpen },
      { label: 'Safe Meds', to: '/medical-guides/medicine-safety', icon: Pill },
      { label: 'Med Hub', to: '/navigation-hub', icon: Hospital },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'Elder Profile', to: '/profile', icon: User },
      { label: 'Settings', to: '/settings', icon: Settings },
    ],
  },
]

function SidebarContent({
  collapsed,
  onNavigate,
  onLogout,
}: {
  collapsed: boolean
  onNavigate?: () => void
  onLogout: () => void
}) {
  const { user, profile } = useAuth()
  const avatar = resolveProfileImageUrl(profile?.profile_image) ?? '/drawables/profile.png'
  const displayName = profile?.full_name?.trim() || user?.name?.trim() || 'User'

  return (
    <div className="flex flex-col h-full">
      {/* Brand matching Android Splash */}
      <Link
        to="/dashboard"
        onClick={onNavigate}
        className={`flex items-center gap-3 h-[72px] px-4 border-b border-[#EDE7F6] shrink-0 ${
          collapsed ? 'justify-center px-2' : ''
        }`}
      >
        <img
          src="/drawables/splash.png"
          alt="ElderEase"
          className="w-10 h-10 object-contain rounded-xl shrink-0"
        />
        {!collapsed && (
          <div className="min-w-0 leading-tight">
            <p className="text-[20px] font-black text-[#0D47A1] tracking-tight truncate">
              ElderEase
            </p>
            <p className="text-[10px] font-medium text-[#546E7A] truncate">
              Care • Connect • Comfort
            </p>
          </div>
        )}
      </Link>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Primary">
        {navSections.map((section) => (
          <div key={section.title} className="space-y-1">
            {!collapsed && (
              <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B4EA1]/70">
                {section.title}
              </p>
            )}
            {section.items.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-[16px] px-3 py-2.5 text-[14px] transition-all ${
                      collapsed ? 'justify-center px-2' : ''
                    } ${
                      isActive
                        ? item.emergency
                          ? 'bg-[#FFEDED] text-red-700 font-bold'
                          : 'bg-[#E8DEF8] text-[#2E2E5D] font-bold'
                        : item.emergency
                          ? 'text-red-600 hover:bg-[#FFEDED]/70 font-medium'
                          : 'text-[#49454F] hover:bg-[#F3E9FF]/70 hover:text-[#2E2E5D] font-medium'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.img ? (
                        <img
                          src={item.img}
                          alt=""
                          className="w-5 h-5 object-contain shrink-0"
                        />
                      ) : (
                        Icon && (
                          <Icon
                            className={`w-[19px] h-[19px] shrink-0 ${
                              isActive
                                ? item.emergency
                                  ? 'text-red-600'
                                  : 'text-[#6A4CFF]'
                                : item.emergency
                                  ? 'text-red-500'
                                  : 'text-[#6B4EA1]/75'
                            }`}
                          />
                        )
                      )}
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Bottom User Card */}
      <div className="border-t border-[#EDE7F6] p-3 shrink-0 space-y-2">
        <Link
          to="/profile"
          onClick={onNavigate}
          className={`flex items-center gap-2.5 rounded-[16px] p-2 hover:bg-[#F3E9FF]/60 transition-colors ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <img
            src={avatar}
            alt={displayName}
            onError={(e) => {
              e.currentTarget.src = '/drawables/profile.png'
            }}
            className="w-9 h-9 rounded-full object-cover border-2 border-[#A084F4] shrink-0"
          />
          {!collapsed && (
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-[13px] font-bold text-[#2E2E5D] truncate">{displayName}</p>
              <p className="text-[11px] text-[#6B7280] truncate">{user?.email}</p>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={onLogout}
          title={collapsed ? 'Log Out' : undefined}
          className={`w-full flex items-center gap-2.5 rounded-[14px] px-3 py-2 text-[13px] font-bold text-red-600 hover:bg-[#FFEDED] transition-colors ${
            collapsed ? 'justify-center px-2' : ''
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </div>
  )
}

export function AppLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setMobileOpen(false)
  }, [pathname])

  const handleLogout = async () => {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen w-full flex bg-[#F8FAFC] text-[#1A1C1E]">
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 h-screen sticky top-0 bg-white border-r border-[#EDE7F6] shadow-[2px_0_20px_rgba(46,46,93,0.04)] z-30 transition-[width] duration-200 ${
          collapsed ? 'w-[78px]' : 'w-[258px]'
        }`}
      >
        <SidebarContent collapsed={collapsed} onLogout={() => void handleLogout()} />
        <button
          type="button"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setCollapsed((c) => !c)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white border border-[#EDE7F6] shadow-sm flex items-center justify-center text-[#6A4CFF] hover:bg-[#F3E9FF]"
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] h-full bg-white shadow-2xl flex flex-col">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 z-20 p-2 rounded-full bg-[#F3E9FF] text-[#6A4CFF]"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent
              collapsed={false}
              onNavigate={() => setMobileOpen(false)}
              onLogout={() => void handleLogout()}
            />
          </aside>
        </div>
      )}

      {/* Main Content Area (Full Available Width) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Mobile/Tablet Menu Strip */}
        <div className="lg:hidden sticky top-0 z-20 h-14 px-4 bg-white/95 backdrop-blur-sm border-b border-[#EDE7F6] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="p-2 -ml-2 rounded-xl text-[#2E2E5D] hover:bg-[#F3E9FF]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <img src="/drawables/splash.png" alt="ElderEase" className="w-7 h-7 object-contain" />
            <span className="text-[17px] font-black text-[#0D47A1]">ElderEase</span>
          </div>
          <Link
            to="/emergency"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFEDED] text-red-600 text-[12px] font-bold"
          >
            <img src="/drawables/sosicon.png" alt="" className="w-4 h-4 object-contain" />
            SOS
          </Link>
        </div>

        <main key={pathname} className="flex-1 min-w-0 pb-20 lg:pb-0 animate-fade-in">
          <Outlet />
        </main>
      </div>

      {/* Mobile / Tablet Original 4-Item Android BottomNavBar */}
      <BottomNavBar />
    </div>
  )
}
