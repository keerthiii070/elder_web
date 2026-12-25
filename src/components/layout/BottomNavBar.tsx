import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/dashboard', icon: '/drawables/homeicon.png' },
  { label: 'Diet Planner', to: '/diet-planner', icon: '/drawables/dietrem.png' },
  { label: 'MedScan', to: '/medscan', icon: '/drawables/navmed.png' },
  { label: 'SOS', to: '/emergency', icon: '/drawables/sosicon.png' },
]

export function BottomNavBar() {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 w-full bg-white border-t border-slate-200/80 shadow-[0_-2px_12px_rgba(46,46,93,0.08)] px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-4 items-center max-w-lg mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-1 rounded-2xl transition-colors ${
                isActive ? 'text-[#1D1B20]' : 'text-[#49454F]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex items-center justify-center w-14 h-8 rounded-full transition-colors ${
                    isActive ? 'bg-[#E8DEF8]' : 'bg-transparent'
                  }`}
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="w-6 h-6 object-contain"
                  />
                </span>
                <span
                  className={`text-[11px] leading-tight whitespace-nowrap ${
                    isActive ? 'font-bold text-[#1D1B20]' : 'font-medium text-[#49454F]'
                  }`}
                >
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
