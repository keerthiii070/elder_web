import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, FilePlus2, SquarePlus } from 'lucide-react'

export function NavigationHubPage() {
  const navigate = useNavigate()

  return (
    <div
      className="min-h-screen px-6 sm:px-10 py-6"
      style={{ background: 'linear-gradient(180deg, #E0C3FC 0%, #8EC5FC 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <header className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/30 hover:bg-white/50 flex items-center justify-center text-white shrink-0 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[32px] font-bold text-white leading-tight">Med Hub</h1>
            <p className="text-[16px] text-white/80">Access external health services</p>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-6 pb-10">
          <div className="rounded-[40px] bg-white/50 p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="w-16 h-16 rounded-[16px] bg-white flex items-center justify-center text-[#8E6CEF]">
                <SquarePlus className="w-8 h-8" />
              </div>
              <h2 className="mt-6 text-[24px] font-bold text-white leading-snug">
                Find Hospital Near Me
              </h2>
              <p className="mt-3 text-[14px] text-white/90 leading-[20px]">
                Connect to the national database to locate verified hospitals, clinics, and
                emergency care near your current location.
              </p>
            </div>
            <a
              href="https://hem.nha.gov.in/search"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[56px] rounded-[20px] bg-white hover:bg-white/95 text-[#8E6CEF] text-[16px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              Launch Search <ArrowRight className="w-[18px] h-[18px]" />
            </a>
          </div>

          <div className="rounded-[40px] bg-white/50 p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="w-16 h-16 rounded-[16px] bg-[#8E6CEF] flex items-center justify-center text-white">
                <FilePlus2 className="w-8 h-8" />
              </div>
              <h2 className="mt-6 text-[24px] font-bold text-white leading-snug">
                Medicine &amp; MRP List
              </h2>
              <p className="mt-3 text-[14px] text-white/90 leading-[20px]">
                Search for medicine and their MRP list across various pharmacies and health service
                providers in your vicinity.
              </p>
            </div>
            <a
              href="https://janaushadhi.gov.in/productportfolio/ProductmrpList"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[56px] rounded-[20px] bg-white hover:bg-white/95 text-[#8E6CEF] text-[16px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              View List <ArrowRight className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
