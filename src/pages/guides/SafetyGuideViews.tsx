import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Accessibility,
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bath,
  BatteryWarning,
  Bolt,
  BriefcaseMedical,
  CalendarOff,
  ChevronDown,
  ChevronUp,
  Circle,
  CircleDot,
  Clock,
  Coffee,
  CupSoda,
  Droplet,
  Droplets,
  Dumbbell,
  Eye,
  Flower2,
  Frown,
  GlassWater,
  Hammer,
  Heart,
  HeartPulse,
  HelpCircle,
  History,
  IceCream,
  Info,
  LayoutGrid,
  Leaf,
  Lightbulb,
  List,
  MessageSquare,
  Moon,
  Package,
  Pill,
  PlusCircle,
  RefreshCw,
  Scissors,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
  TreeDeciduous,
  Users,
  Utensils,
  UtensilsCrossed,
  Waves,
  Wine,
  XCircle,
} from 'lucide-react'

function SafetyHeader({
  title,
  subtitle,
  darkTitle,
}: {
  title: string
  subtitle?: string
  darkTitle?: boolean
}) {
  const navigate = useNavigate()
  return (
    <header className="px-4 sm:px-8 h-16 flex items-center justify-between">
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="Back"
        className="w-10 h-10 rounded-full bg-white/50 hover:bg-white/80 flex items-center justify-center text-black transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>
      <div className="text-center">
        <p
          className={`font-bold ${
            darkTitle ? 'text-[18px] text-[#1A1C1E]' : 'text-[16px] text-[#673AB7] tracking-[1px]'
          }`}
        >
          {title}
        </p>
        {subtitle && <p className="text-[12px] text-gray-500">{subtitle}</p>}
      </div>
      <div className="w-10" />
    </header>
  )
}

export function SafeUsageGuideView() {
  const guidelines = [
    {
      title: 'Follow the Schedule',
      desc: 'Take medicine at the same time every day as prescribed. Set alarms or use a pill organizer to help you remember.',
      Icon: Clock,
      bg: '#E3F2FD',
      tint: '#2196F3',
    },
    {
      title: 'Check Food Requirements',
      desc: 'Some medicines must be taken with food, while others on an empty stomach. Read the label carefully.',
      Icon: Utensils,
      bg: '#E8F5E9',
      tint: '#4CAF50',
    },
    {
      title: "Don't Skip Doses",
      desc: 'Consistency is key for medication effectiveness. If you miss a dose, consult your pharmacist on what to do.',
      Icon: CalendarOff,
      bg: '#FFF3E0',
      tint: '#FF9800',
    },
    {
      title: 'Store Correctly',
      desc: 'Keep medications in a cool, dry place away from direct sunlight and out of reach of children.',
      Icon: Sun,
      bg: '#FFEBEE',
      tint: '#F44336',
    },
    {
      title: 'Check Expiry Dates',
      desc: 'Never take expired medicine. They may lose effectiveness or become harmful over time.',
      Icon: History,
      bg: '#F3E5F5',
      tint: '#9C27B0',
    },
    {
      title: 'Use a Pill Organizer',
      desc: 'A weekly pill box can help you stay organized and prevent missing or doubling doses.',
      Icon: LayoutGrid,
      bg: '#E0F2F1',
      tint: '#009688',
    },
    {
      title: "Don't Share Meds",
      desc: 'Medication is prescribed specifically for you. Sharing can be dangerous and ineffective.',
      Icon: Users,
      bg: '#EFEBE9',
      tint: '#795548',
    },
  ]

  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: 'linear-gradient(180deg, #C49BFB 0%, #F8FAFC 100%)' }}
    >
      <SafetyHeader title="Safety Guide" darkTitle />

      <main className="max-w-5xl mx-auto px-6 pt-5 space-y-6">
        <div className="rounded-[32px] bg-white/95 p-6 flex flex-col items-center text-center shadow-xs">
          <div className="w-16 h-16 rounded-full bg-[#F3E5F5] flex items-center justify-center">
            <Shield className="w-8 h-8 text-[#9C27B0]" />
          </div>
          <h1 className="mt-6 text-[22px] font-extrabold text-[#1A1C1E]">
            How To Take Medicine Safely
          </h1>
          <p className="mt-3 text-[14px] text-gray-500 leading-[20px] max-w-lg">
            Follow these key guidelines to ensure your medication works effectively and keeps you
            healthy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {guidelines.map(({ title, desc, Icon, bg, tint }) => (
            <div key={title} className="rounded-[24px] bg-white/95 p-5 flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: bg, color: tint }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-[16px] text-[#1A1C1E]">{title}</h2>
                <p className="mt-1 text-[13px] text-gray-500 leading-[18px]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

interface MistakeData {
  title: string
  shortDesc: string
  fullDescription: string
  advice: string
  Icon: typeof Scissors
  iconBg: string
  iconTint: string
}

const mistakesList: MistakeData[] = [
  {
    title: 'Splitting Pills Incorrectly',
    shortDesc: 'Not all pills are meant to be split',
    fullDescription:
      "Splitting a pill that isn't designed for it can cause the medication to be released too quickly or unevenly, potentially leading to an overdose or reduced effectiveness.",
    advice:
      'Only split pills that are scored (have a pre-cut line). Never split capsules, enteric-coated tablets, or extended-release medications.',
    Icon: Scissors,
    iconBg: '#FFEBEE',
    iconTint: '#EF5350',
  },
  {
    title: 'Mixing Up Timing',
    shortDesc: 'Consistency is key',
    fullDescription:
      'Taking medication at random times can lead to fluctuations in blood levels, making the treatment less effective or increasing side effects.',
    advice:
      'Use a daily pill organizer and set phone alarms. Try to associate taking your medicine with a daily routine like brushing your teeth or eating breakfast.',
    Icon: Clock,
    iconBg: '#FFF3E0',
    iconTint: '#FF9800',
  },
  {
    title: 'Stopping Meds Early',
    shortDesc: 'Especially common with antibiotics',
    fullDescription:
      'Many people stop taking their medicine as soon as they feel better. This can allow the condition to return or contribute to antibiotic resistance.',
    advice:
      'Always complete the full course of your medication as prescribed by your doctor, even if your symptoms have disappeared.',
    Icon: XCircle,
    iconBg: '#E8F5E9',
    iconTint: '#4CAF50',
  },
  {
    title: 'Storing in the Bathroom',
    shortDesc: 'Heat and moisture damage meds',
    fullDescription:
      'The moisture and temperature changes in a bathroom can cause medications to break down and lose potency before their expiration date.',
    advice:
      'Store your medications in a cool, dry place away from direct sunlight, such as a dedicated cabinet in a hallway or bedroom dresser.',
    Icon: Bath,
    iconBg: '#E1F5FE',
    iconTint: '#03A9F4',
  },
  {
    title: 'Using Kitchen Spoons',
    shortDesc: 'Inaccurate liquid measurements',
    fullDescription:
      'Standard household spoons vary widely in size and do not provide an accurate dose for liquid medications, which is risky for seniors.',
    advice:
      'Always use the measuring device (cup, syringe, or spoon) provided by the manufacturer or your pharmacist for liquid doses.',
    Icon: Utensils,
    iconBg: '#F3E5F5',
    iconTint: '#9C27B0',
  },
  {
    title: 'Taking Double Doses',
    shortDesc: 'Trying to make up for a missed one',
    fullDescription:
      "If you miss a dose, taking two at once to 'catch up' can cause toxic levels of the drug in your system and severe side effects.",
    advice:
      "If you miss a dose, take it as soon as you remember unless it's almost time for your next one. Never double up without consulting your doctor.",
    Icon: PlusCircle,
    iconBg: '#FFEBEE',
    iconTint: '#EF5350',
  },
  {
    title: 'Using Expired Meds',
    shortDesc: 'Potency and safety issues',
    fullDescription:
      'Medications can become less effective or even chemically unstable after their expiration date, which may be dangerous for chronic conditions.',
    advice:
      'Check your medicine cabinet every six months. Safely dispose of any expired medications at a local pharmacy or drug take-back location.',
    Icon: AlertTriangle,
    iconBg: '#FFF3E0',
    iconTint: '#FF9800',
  },
  {
    title: 'Crushing Time-Release Pills',
    shortDesc: "Can lead to dangerous 'dose dumping'",
    fullDescription:
      'Extended-release (ER/XR) pills are meant to release slowly. Crushing them causes the entire dose to enter the blood at once.',
    advice:
      "Check with your pharmacist if you have trouble swallowing. Some meds have liquid versions or shouldn't be crushed under any circumstances.",
    Icon: Hammer,
    iconBg: '#E8F5E9',
    iconTint: '#4CAF50',
  },
  {
    title: 'Ignoring OTC Brand Names',
    shortDesc: 'Hidden duplicate ingredients',
    fullDescription:
      'Many over-the-counter brands contain the same active ingredients (like acetaminophen). Taking multiple can lead to accidental overdose.',
    advice:
      "Always read the 'Active Ingredients' list on every bottle. Be careful not to take two different products that contain the same drug.",
    Icon: Package,
    iconBg: '#E1F5FE',
    iconTint: '#03A9F4',
  },
  {
    title: 'Not Refilling on Time',
    shortDesc: 'Gaps in chronic care',
    fullDescription:
      'Running out of essential medications for heart disease or diabetes can cause sudden health crises or hospitalizations.',
    advice:
      'Set a reminder to request a refill when you have 7 days of medication left. Use pharmacy apps for auto-refill if available.',
    Icon: RefreshCw,
    iconBg: '#F3E5F5',
    iconTint: '#9C27B0',
  },
  {
    title: 'Mixing Multiple Medications in One Container',
    shortDesc: 'Identification risk',
    fullDescription:
      'Storing different pills in the same bottle can lead to taking the wrong medication, especially if they look similar.',
    advice:
      'Keep each medication in its original container with the label intact. Only move them to a pill organizer when ready for use.',
    Icon: Users,
    iconBg: '#E1F5FE',
    iconTint: '#03A9F4',
  },
  {
    title: 'Ignoring Side Effects',
    shortDesc: 'Delayed response to reactions',
    fullDescription:
      "Many seniors dismiss side effects as 'just getting old', which can delay treatment for serious adverse reactions.",
    advice:
      'Report any new or unusual symptoms to your doctor immediately. Keep a symptoms diary to track when they occur.',
    Icon: ShieldCheck,
    iconBg: '#FFEBEE',
    iconTint: '#F44336',
  },
]

function MistakeCard({ m }: { m: MistakeData }) {
  const [open, setOpen] = useState(false)
  const Icon = m.Icon
  return (
    <div className="rounded-[32px] bg-white/95 p-5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-4 text-left"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: m.iconBg, color: m.iconTint }}
        >
          <Icon className="w-7 h-7" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[18px] text-[#4A148C]">{m.title}</p>
          <p className="text-[13px]" style={{ color: m.iconTint }}>
            {m.shortDesc}
          </p>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
        )}
      </button>
      {open && (
        <div className="pt-4 space-y-4">
          <p className="text-[14px] text-gray-500 leading-[20px]">{m.fullDescription}</p>
          <div className="rounded-[20px] bg-[#F3E5F5]/60 p-4 flex items-start gap-3">
            <Lightbulb className="w-[18px] h-[18px] text-[#7C4DFF] shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-extrabold text-[#7C4DFF] tracking-[1px]">ADVICE</p>
              <p className="mt-1 text-[13px] text-gray-500 leading-[18px]">{m.advice}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function CommonMistakesView() {
  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: 'linear-gradient(180deg, #C49BFB 0%, #F8FAFC 100%)' }}
    >
      <SafetyHeader title="SAFETY GUIDE" />

      <main className="max-w-5xl mx-auto px-6 pt-5 space-y-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[#7C4DFF] p-6 text-white">
          <div className="pointer-events-none absolute -top-5 right-6 w-[120px] h-[120px] rounded-full bg-white/10" />
          <span className="inline-block px-3 py-1.5 rounded-[12px] bg-white/20 text-[12px] font-bold">
            Key Insights
          </span>
          <h1 className="mt-4 text-[28px] font-extrabold leading-[34px]">
            Common Medicine
            <br />
            Mistakes
          </h1>
          <p className="mt-3 text-[14px] text-white/80 leading-[20px] max-w-xl">
            Many seniors accidentally misuse medication. Here are the most frequent errors and how
            to avoid them.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-[20px] font-bold text-[#4A148C]">Key Principles</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              { title: 'Stay Organized', desc: 'Use a daily pill organizer to keep track of doses.', Icon: Package },
              { title: 'Stay Informed', desc: 'Ask your pharmacist about every new prescription.', Icon: Info },
              { title: 'Stay Consistent', desc: 'Take medications at the same time each day.', Icon: RefreshCw },
            ].map(({ title, desc, Icon }) => (
              <div key={title} className="rounded-[20px] bg-white/90 p-4 flex items-center gap-4">
                <Icon className="w-6 h-6 text-[#7C4DFF] shrink-0" />
                <div>
                  <p className="font-bold text-[16px] text-black">{title}</p>
                  <p className="text-[12px] text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-bold text-[#4A148C]">Detailed Guide</h2>
          <div className="grid md:grid-cols-2 gap-4 items-start">
            {mistakesList.map((m) => (
              <MistakeCard key={m.title} m={m} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

interface InteractionData {
  title: string
  subtitle: string
  warning: string
  potentialEffects: string
  Icon: typeof Wine
  iconBg: string
  iconTint: string
}

const interactionList: InteractionData[] = [
  { title: 'Alcohol', subtitle: 'Interacts with: Antibiotics, Painkillers', warning: 'Can cause severe drowsiness, liver damage, or rapid heartbeat.', potentialEffects: 'Consuming alcohol while taking medications can intensify drowsiness, cause severe dizziness, and increase the risk of liver damage or stomach bleeding.', Icon: Wine, iconBg: '#FFF3E0', iconTint: '#FF9800' },
  { title: 'Grapefruit', subtitle: 'Interacts with: Statins (Cholesterol)', warning: 'Can cause the medicine to build up to dangerous levels in your body.', potentialEffects: 'Compounds in grapefruit prevent the breakdown of statins, leading to higher drug levels in the blood. This can cause muscle pain and toxicity.', Icon: Utensils, iconBg: '#FFF9C4', iconTint: '#FBC02D' },
  { title: 'Dairy Products', subtitle: 'Interacts with: Tetracycline Antibiotics', warning: 'Calcium can prevent the body from absorbing the antibiotic.', potentialEffects: 'Calcium binds to the antibiotic in the stomach, preventing absorption. Take these medications at least 2 hours before or after dairy.', Icon: IceCream, iconBg: '#E3F2FD', iconTint: '#2196F3' },
  { title: 'Leafy Greens', subtitle: 'Interacts with: Blood Thinners (Warfarin)', warning: 'Vitamin K can counteract the effects of blood thinners.', potentialEffects: 'High Vitamin K in spinach, kale, and chard helps blood clot, which opposes the effect of blood thinners like Warfarin.', Icon: Leaf, iconBg: '#E8F5E9', iconTint: '#4CAF50' },
  { title: 'Aged Cheeses', subtitle: 'Interacts with: MAOIs (Antidepressants)', warning: 'Can cause dangerously high blood pressure spikes.', potentialEffects: 'Foods rich in tyramine (aged cheese, cured meats) can cause a dangerous spike in blood pressure when combined with MAOIs.', Icon: UtensilsCrossed, iconBg: '#FFF9C4', iconTint: '#FBC02D' },
  { title: 'Bananas & Potassium', subtitle: 'Interacts with: ACE Inhibitors', warning: 'Can cause high potassium levels, leading to heart palpitations.', potentialEffects: 'ACE Inhibitors increase potassium in your body. Eating too many potassium-rich foods can lead to heart rhythm problems.', Icon: Utensils, iconBg: '#FFFDE7', iconTint: '#FFD600' },
  { title: 'Licorice', subtitle: 'Interacts with: Digoxin', warning: 'Can increase the risk of toxicity or reduce effectiveness.', potentialEffects: 'Glycyrrhizin in licorice can deplete potassium, increasing the risk of digoxin toxicity and potentially leading to heart failure.', Icon: Flower2, iconBg: '#F3E5F5', iconTint: '#9C27B0' },
  { title: 'Aspirin', subtitle: 'Interacts with: Ibuprofen', warning: "Ibuprofen can block Aspirin's heart-protective benefits.", potentialEffects: "Taking ibuprofen before aspirin can block aspirin's antiplatelet effect, reducing its ability to prevent heart attacks.", Icon: BriefcaseMedical, iconBg: '#FFEBEE', iconTint: '#F44336' },
  { title: 'Ginseng', subtitle: 'Interacts with: Insulin', warning: 'May lower blood sugar too much (hypoglycemia).', potentialEffects: 'Ginseng has blood sugar lowering properties. Combining it with insulin can cause a dangerous drop in glucose levels.', Icon: TreeDeciduous, iconBg: '#DCEDC8', iconTint: '#689F38' },
  { title: 'Coffee', subtitle: 'Interacts with: Bronchodilators', warning: 'Caffeine can increase heart rate and jitteriness.', potentialEffects: 'Both caffeine and bronchodilators stimulate the heart. Using them together can lead to racing heart and palpitations.', Icon: Coffee, iconBg: '#EFEBE9', iconTint: '#795548' },
  { title: 'Multi-vitamins', subtitle: 'Interacts with: Certain Antibiotics', warning: 'Minerals like zinc and iron can prevent antibiotic absorption.', potentialEffects: 'Metals in multivitamins can bind to antibiotics like ciprofloxacin, making them less effective at fighting infection.', Icon: Sparkles, iconBg: '#E1F5FE', iconTint: '#0288D1' },
  { title: 'Chamomile Tea', subtitle: 'Interacts with: Sedatives', warning: 'Increased risk of severe drowsiness and slowed breathing.', potentialEffects: 'Chamomile has mild sedative properties. Combining it with prescribed sedatives can cause excessive sleepiness.', Icon: CupSoda, iconBg: '#F1F8E9', iconTint: '#8BC34A' },
  { title: 'Fiber Supplements', subtitle: 'Interacts with: Digoxin', warning: 'Can reduce the absorption of heart medication.', potentialEffects: 'High amounts of fiber can bind to digoxin in the gut, reducing its concentration in the blood and its effectiveness.', Icon: Droplets, iconBg: '#FDF5E6', iconTint: '#DAA520' },
  { title: 'Magnesium', subtitle: 'Interacts with: Blood Pressure Meds', warning: 'May cause blood pressure to drop too low.', potentialEffects: 'Magnesium can have a mild blood pressure lowering effect. Combined with BP meds, it may cause dizziness or fainting.', Icon: Bolt, iconBg: '#E0F2F1', iconTint: '#009688' },
  { title: 'Probiotics', subtitle: 'Interacts with: Antibiotics', warning: 'Antibiotics can kill the beneficial bacteria in probiotics.', potentialEffects: 'While probiotics help gut health, taking them simultaneously with antibiotics can render the probiotic ineffective.', Icon: Shield, iconBg: '#E8EAF6', iconTint: '#3F51B5' },
  { title: 'Omega-3 / Fish Oil', subtitle: 'Interacts with: Blood Thinners', warning: 'Increased risk of easy bruising or prolonged bleeding.', potentialEffects: 'High doses of Omega-3 can have mild antiplatelet effects, which can amplify the effect of prescribed blood thinners.', Icon: Waves, iconBg: '#E0F7FA', iconTint: '#00BCD4' },
  { title: 'Melatonin', subtitle: 'Interacts with: Diabetes Medications', warning: 'May interfere with blood sugar regulation.', potentialEffects: 'Melatonin can sometimes affect how insulin works, potentially making it harder to maintain stable blood sugar levels.', Icon: Moon, iconBg: '#E8EAF6', iconTint: '#3F51B5' },
  { title: "St. John's Wort", subtitle: 'Interacts with: Statins', warning: 'Can reduce the amount of statin in your blood.', potentialEffects: "St. John's Wort speeds up the breakdown of statins in the liver, leading to lower levels and reduced efficacy.", Icon: Flower2, iconBg: '#FFF9C4', iconTint: '#FBC02D' },
  { title: 'Orange Juice', subtitle: 'Interacts with: Beta Blockers', warning: 'May decrease the absorption and effectiveness of the drug.', potentialEffects: 'Orange juice can block the transporters that carry some beta-blockers into the bloodstream.', Icon: Droplet, iconBg: '#FFF3E0', iconTint: '#FF9800' },
  { title: 'Antacids', subtitle: 'Interacts with: Iron Supplements', warning: 'Prevents iron from being absorbed properly.', potentialEffects: 'The alkaline environment created by antacids makes it harder for the body to absorb iron effectively.', Icon: Pill, iconBg: '#E0F7FA', iconTint: '#00BCD4' },
  { title: 'Ginger', subtitle: 'Interacts with: Diabetes Meds', warning: 'May enhance blood sugar lowering effects.', potentialEffects: 'Ginger can naturally lower blood sugar. When used with diabetes meds, it might cause hypoglycemia.', Icon: Leaf, iconBg: '#EFEBE9', iconTint: '#795548' },
  { title: 'Cranberry Juice', subtitle: 'Interacts with: Warfarin', warning: 'May increase the blood-thinning effect and bleeding risk.', potentialEffects: 'Cranberry juice may inhibit the enzyme that metabolizes warfarin, potentially leading to dangerous drug levels.', Icon: GlassWater, iconBg: '#FFEBEE', iconTint: '#E91E63' },
  { title: 'Vitamin E', subtitle: 'Interacts with: Warfarin', warning: 'May increase the risk of bleeding.', potentialEffects: 'Vitamin E has minor blood-thinning properties that can add to the effect of warfarin, increasing bleeding risk.', Icon: Droplet, iconBg: '#FFFDE7', iconTint: '#FBC02D' },
  { title: 'Tyramine Foods', subtitle: 'Interacts with: MAOIs', warning: 'Can cause dangerously high blood pressure spikes.', potentialEffects: 'Tyramine is found in fermented foods. MAOIs block the enzyme that breaks it down, leading to BP spikes.', Icon: UtensilsCrossed, iconBg: '#FFCCBC', iconTint: '#FF5722' },
  { title: 'Zinc', subtitle: 'Interacts with: Antibiotics (Quinolones)', warning: 'Can interfere with the absorption of the antibiotic.', potentialEffects: 'Zinc can bind to antibiotics like levofloxacin in the stomach, preventing them from entering the bloodstream.', Icon: CircleDot, iconBg: '#ECEFF1', iconTint: '#607D8B' },
  { title: 'Ginkgo Biloba', subtitle: 'Interacts with: Anticonvulsants', warning: 'Can reduce the effectiveness of seizure medications.', potentialEffects: 'Ginkgo might decrease the effectiveness of medications used to prevent seizures, like carbamazepine.', Icon: Leaf, iconBg: '#E8F5E9', iconTint: '#4CAF50' },
  { title: 'Garlic Supplements', subtitle: 'Interacts with: Anti-platelets', warning: 'May further thin the blood and increase bleeding risk.', potentialEffects: 'Garlic has natural antiplatelet properties. Using concentrated supplements can increase bleeding risk with meds like Plavix.', Icon: Circle, iconBg: '#F1F8E9', iconTint: '#8BC34A' },
  { title: 'Green Tea', subtitle: 'Interacts with: Simvastatin', warning: 'May increase levels of simvastatin in the blood.', potentialEffects: 'Compounds in green tea might interfere with the metabolism of certain statins, increasing their concentration.', Icon: CupSoda, iconBg: '#F1F8E9', iconTint: '#8BC34A' },
  { title: 'Potassium Supplements', subtitle: 'Interacts with: Spironolactone', warning: 'Can lead to dangerously high blood potassium levels.', potentialEffects: 'Spironolactone is a potassium-sparing diuretic. Adding supplements can cause hyperkalemia, affecting the heart.', Icon: Bolt, iconBg: '#FFFDE7', iconTint: '#FFEB3B' },
  { title: 'NSAIDs (Ibuprofen)', subtitle: 'Interacts with: Diuretics', warning: 'Can reduce the effectiveness of blood pressure control.', potentialEffects: 'NSAIDs can cause the body to retain salt and water, which counteracts the effect of diuretic medications.', Icon: ShieldCheck, iconBg: '#FFEBEE', iconTint: '#F44336' },
  { title: 'Calcium', subtitle: 'Interacts with: Thyroid Meds', warning: 'Can interfere with the absorption of thyroid hormone.', potentialEffects: 'Calcium supplements can bind to levothyroxine. They should be taken at least 4 hours apart.', Icon: Pill, iconBg: '#E3F2FD', iconTint: '#2196F3' },
  { title: "St. John's Wort", subtitle: 'Interacts with: Digoxin', warning: 'Can significantly lower digoxin levels in the blood.', potentialEffects: 'This herb increases the activity of drug transporters, clearing digoxin from the body too quickly.', Icon: TreeDeciduous, iconBg: '#FFF9C4', iconTint: '#FBC02D' },
  { title: 'Vitamin K', subtitle: 'Interacts with: Aspirin', warning: 'May interfere with the blood-thinning effect.', potentialEffects: 'Vitamin K is essential for clotting. Excessive intake can counteract the antiplatelet effect of daily aspirin.', Icon: List, iconBg: '#F1F8E9', iconTint: '#8BC34A' },
  { title: 'Valerian Root', subtitle: 'Interacts with: Benzodiazepines', warning: 'Can cause excessive sedation and impaired coordination.', potentialEffects: 'Valerian root has calming effects that multiply the central nervous system depression of anti-anxiety meds.', Icon: Flower2, iconBg: '#F3E5F5', iconTint: '#9C27B0' },
  { title: 'Coenzyme Q10', subtitle: 'Interacts with: Blood Pressure Meds', warning: 'May add to the effect of BP lowering medications.', potentialEffects: 'CoQ10 can naturally lower blood pressure. elders should monitor for hypotension when starting it.', Icon: CircleDot, iconBg: '#E1F5FE', iconTint: '#03A9F4' },
]

function InteractionCard({ item }: { item: InteractionData }) {
  const [open, setOpen] = useState(false)
  const Icon = item.Icon
  return (
    <div className="rounded-[24px] bg-white/95 p-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-4 text-left"
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: item.iconBg, color: item.iconTint }}
        >
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[17px] text-[#1A1C1E]">{item.title}</p>
          <p className="text-[12px] text-gray-500">{item.subtitle}</p>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
        )}
      </button>
      {open && (
        <div className="pt-4 space-y-3">
          <p className="text-[11px] font-bold tracking-[0.5px] text-gray-500">POTENTIAL EFFECTS</p>
          <p className="text-[14px] text-gray-500 leading-[20px]">{item.potentialEffects}</p>
          <div className="rounded-[16px] bg-[#FFEBEE]/60 p-3 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#F44336] shrink-0 mt-0.5" />
            <p className="text-[13px] text-[#C62828] leading-[18px]">{item.warning}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export function InteractionsView() {
  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: 'linear-gradient(180deg, #C49BFB 0%, #F8FAFC 100%)' }}
    >
      <SafetyHeader title="SAFETY GUIDE" />

      <main className="max-w-5xl mx-auto px-6 pt-5 space-y-4">
        <h1 className="text-[18px] font-bold text-[#1A1C1E]">Common Interactions</h1>
        <div className="grid md:grid-cols-2 gap-4 items-start">
          {interactionList.map((item, idx) => (
            <InteractionCard key={`${item.title}-${idx}`} item={item} />
          ))}
        </div>
      </main>
    </div>
  )
}

interface SideEffectData {
  title: string
  subtitle: string
  description: string
  advice: string
  Icon: typeof Frown
  iconBg: string
  iconTint: string
}

const sideEffectsList: SideEffectData[] = [
  { title: 'Nausea & Vomiting', subtitle: 'Common with antibiotics', description: 'A feeling of sickness with an inclination to vomit. This is one of the most frequent side effects when starting a new medication, as your digestive system adjusts to the chemical changes.', advice: 'Take your medication with food unless directed otherwise. Eat smaller, more frequent meals and avoid spicy or greasy foods. Sip clear fluids to stay hydrated.', Icon: Frown, iconBg: '#F3E5F5', iconTint: '#9C27B0' },
  { title: 'Drowsiness', subtitle: 'Common in allergy meds', description: 'Feeling abnormally sleepy, sluggish, or less alert than usual. This often happens with antihistamines, certain pain relievers, and sleep aids.', advice: 'Avoid driving or operating heavy machinery. Take the medication in the evening if possible. Be careful when standing up quickly to avoid falls.', Icon: Moon, iconBg: '#E8EAF6', iconTint: '#3F51B5' },
  { title: 'Headaches', subtitle: 'Mild to moderate intensity', description: 'Persistent or throbbing pain in the head. Medications can cause headaches due to changes in blood vessel dilation or chemical imbalances.', advice: 'Ensure you are drinking enough water. Rest in a quiet, dark room. If headaches persist, consult your doctor about adjusting your dosage.', Icon: Frown, iconBg: '#F3E5F5', iconTint: '#9C27B0' },
  { title: 'Skin Rashes', subtitle: 'Observe for spreading redness', description: 'Development of red patches, bumps, or itchy skin. This could be a mild reaction or an early sign of an allergy.', advice: 'Keep the area clean and dry. Avoid scratching. Use mild, fragrance-free soaps. If the rash spreads rapidly or is accompanied by itching, notify your doctor.', Icon: Sparkles, iconBg: '#F3E5F5', iconTint: '#9C27B0' },
  { title: 'Dizziness', subtitle: 'Common when starting BP meds', description: 'A sensation of spinning or feeling lightheaded. Blood pressure medications often cause this as the body adjusts to lower pressure.', advice: 'Get up slowly from sitting or lying positions. Sit back down if you feel faint. Stay well-hydrated throughout the day.', Icon: RefreshCw, iconBg: '#E1F5FE', iconTint: '#03A9F4' },
  { title: 'Dry Mouth', subtitle: 'Often caused by antidepressants', description: "A condition where the salivary glands don't make enough saliva to keep the mouth wet. Common with many chronic medications.", advice: 'Sip water frequently. Use sugar-free candy or gum to stimulate saliva. Maintain good oral hygiene to prevent cavities.', Icon: Droplet, iconBg: '#FFF3E0', iconTint: '#FF9800' },
  { title: 'Constipation', subtitle: 'Common with pain medications', description: 'Difficulty passing stools or infrequent bowel movements. Opioid pain relievers are a frequent cause.', advice: 'Increase your intake of high-fiber foods like fruits and vegetables. Drink plenty of water and engage in regular gentle exercise like walking.', Icon: ArrowDown, iconBg: '#EFEBE9', iconTint: '#795548' },
  { title: 'Diarrhea', subtitle: 'May occur with some supplements', description: 'Loose, watery stools occurring more frequently than usual. Antibiotics often cause this by disrupting natural gut bacteria.', advice: 'Eat bland foods like bananas, rice, and toast (BRAT diet). Avoid dairy and high-fat foods until symptoms resolve. Stay hydrated with electrolytes.', Icon: ArrowUp, iconBg: '#F1F8E9', iconTint: '#8BC34A' },
  { title: 'Fatigue', subtitle: 'General feeling of tiredness', description: 'A persistent feeling of exhaustion or lack of energy. Beta-blockers and some statins can contribute to this feeling.', advice: 'Allow yourself more rest periods during the day. Ensure you are getting quality sleep at night. Gentle activity can actually help reduce fatigue over time.', Icon: BatteryWarning, iconBg: '#FFF9C4', iconTint: '#FBC02D' },
  { title: 'Muscle Pain', subtitle: 'Potential effect of statins', description: 'Unexplained aching, tenderness, or weakness in muscles. Statins (for cholesterol) sometimes cause this reaction.', advice: 'Inform your doctor if pain is severe or accompanied by dark urine. Do not stop medication without medical advice, but monitor symptoms closely.', Icon: Dumbbell, iconBg: '#FFEBEE', iconTint: '#F44336' },
  { title: 'Insomnia', subtitle: 'Difficulty falling asleep', description: 'Problems falling or staying asleep. Decongestants or steroids taken late in the day can cause this.', advice: 'Take stimulating medications in the morning. Establish a relaxing bedtime routine and avoid caffeine in the afternoon and evening.', Icon: Sun, iconBg: '#E8EAF6', iconTint: '#3F51B5' },
  { title: 'Loss of Appetite', subtitle: 'Reduced desire to eat', description: 'A noticeable decrease in hunger or interest in food. This can lead to unwanted weight loss in seniors.', advice: 'Eat smaller, more frequent meals. Focus on nutrient-dense foods. If the loss of appetite is significant, discuss meal supplements with your doctor.', Icon: UtensilsCrossed, iconBg: '#FFF3E0', iconTint: '#FF9800' },
  { title: 'Blurred Vision', subtitle: 'Should be reported to doctor', description: 'Loss of sharpness of vision, making objects appear out of focus. Some eye drops and systemic meds can cause temporary blurring.', advice: 'Use caution with activities requiring clear sight. If blurring is sudden or accompanied by eye pain, contact your eye specialist immediately.', Icon: Eye, iconBg: '#EDE7F6', iconTint: '#673AB7' },
  { title: 'Heart Palpitations', subtitle: 'Feeling of irregular heartbeat', description: 'Feelings of a fast-beating, fluttering, or pounding heart. Can be caused by inhalers or some cold medications.', advice: 'Sit down and try to relax with deep breathing. Avoid caffeine and nicotine. Report these episodes to your healthcare provider.', Icon: Heart, iconBg: '#FFEBEE', iconTint: '#F44336' },
  { title: 'Confusion', subtitle: 'Especially important for seniors', description: 'A state of disturbed consciousness where you may not know where you are or what is happening. Seniors are more susceptible to this side effect.', advice: 'Keep a clear list of all medications. Have a family member monitor for behavior changes. Consult your doctor immediately if confusion occurs.', Icon: HelpCircle, iconBg: '#E1F5FE', iconTint: '#03A9F4' },
  { title: 'Joint Pain', subtitle: 'Stiffness or aching in joints', description: 'New or worsening pain in the joints. Some medications for osteoporosis or high blood pressure can occasionally cause this.', advice: 'Apply gentle warmth to the affected joints. Stay active with low-impact movements like stretching. Discuss pain relief options with your doctor.', Icon: Accessibility, iconBg: '#EFEBE9', iconTint: '#795548' },
  { title: 'Swelling', subtitle: 'Especially in ankles or feet', description: 'Fluid retention (edema) causing puffiness in the lower limbs. Common with some calcium channel blockers.', advice: 'Elevate your feet when sitting. Avoid salty foods which can worsen fluid retention. Wear comfortable, non-restrictive shoes.', Icon: PlusCircle, iconBg: '#E3F2FD', iconTint: '#2196F3' },
  { title: 'Cough', subtitle: 'Dry, persistent cough', description: "A nagging, non-productive cough that doesn't go away. This is a well-known side effect of ACE inhibitors.", advice: 'Sip water or use sugar-free lozenges to soothe the throat. If the cough is disruptive to sleep, ask your doctor about alternative medications.', Icon: MessageSquare, iconBg: '#F1F8E9', iconTint: '#8BC34A' },
  { title: 'Increased Sensitivity to Sun', subtitle: 'Easy sunburn risk', description: 'Skin becomes much more sensitive to ultraviolet (UV) rays. Common with certain antibiotics and diuretics.', advice: 'Wear sunscreen (SPF 30+) even on cloudy days. Wear protective clothing and a hat. Avoid direct sunlight during peak hours.', Icon: Sun, iconBg: '#FFF9C4', iconTint: '#FBC02D' },
  { title: 'Anxiety', subtitle: 'Feeling nervous or restless', description: "New feelings of worry, unease, or being 'on edge'. Stimulants and some thyroid medications can cause this.", advice: 'Practice relaxation techniques like deep breathing or meditation. Limit caffeine. Speak with your doctor if anxiety interferes with your daily life.', Icon: HeartPulse, iconBg: '#E1F5FE', iconTint: '#03A9F4' },
]

function ReactionCard({ effect }: { effect: SideEffectData }) {
  const [open, setOpen] = useState(false)
  const Icon = effect.Icon
  return (
    <div className="rounded-[32px] bg-white/95 p-5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-4 text-left"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: effect.iconBg, color: effect.iconTint }}
        >
          <Icon className="w-7 h-7" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[18px] text-[#4A148C]">{effect.title}</p>
          <p className="text-[13px]" style={{ color: effect.iconTint }}>
            {effect.subtitle}
          </p>
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-gray-500 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
        )}
      </button>
      {open && (
        <div className="pt-4 space-y-4">
          <p className="text-[14px] text-gray-500 leading-[20px]">{effect.description}</p>
          <div className="rounded-[20px] bg-[#F3E5F5]/60 p-4 flex items-start gap-3">
            <Lightbulb className="w-[18px] h-[18px] text-[#7C4DFF] shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-extrabold text-[#7C4DFF] tracking-[1px]">ADVICE</p>
              <p className="mt-1 text-[13px] text-gray-500 leading-[18px]">{effect.advice}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function SideEffectsView() {
  return (
    <div
      className="min-h-screen pb-10"
      style={{ background: 'linear-gradient(180deg, #C49BFB 0%, #F8FAFC 100%)' }}
    >
      <SafetyHeader title="Side Effects" subtitle="Safety Guide" darkTitle />

      <main className="max-w-5xl mx-auto px-6 pt-5 space-y-6">
        <div className="rounded-[32px] bg-[#FF5252] p-5 flex items-center gap-4 text-white">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[16px] font-bold">Emergency Warning</p>
            <p className="mt-1 text-[12px] text-white/90 leading-[16px]">
              If you experience swelling of the face, difficulty breathing, or severe rash, call
              emergency services immediately.
            </p>
          </div>
        </div>

        <h2 className="text-[20px] font-bold text-[#4A148C]">Detailed Guide</h2>

        <div className="grid md:grid-cols-2 gap-4 items-start">
          {sideEffectsList.map((e) => (
            <ReactionCard key={e.title} effect={e} />
          ))}
        </div>
      </main>
    </div>
  )
}
