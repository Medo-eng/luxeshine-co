import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Check, Minus, Plus, Sparkles } from 'lucide-react'
import { AnimatedNumber } from './AnimatedNumber'
import { DesignerCredit } from './DesignerCredit'

type CleanType = 'express' | 'deep' | 'post'

const CLEAN_OPTIONS: {
  id: CleanType
  label: string
  multiplier: number
  bullets: string[]
}[] = [
  {
    id: 'express',
    label: 'Express Clean',
    multiplier: 1.0,
    bullets: [
      'Dusting, vacuuming & mopping of all floors',
      'Kitchen counters & appliance exteriors',
      'Bathroom sanitization & tidy-up',
    ],
  },
  {
    id: 'deep',
    label: 'Deep Detail Clean',
    multiplier: 1.5,
    bullets: [
      'Includes hand-wiping baseboards and cabinet fronts',
      'Detailed kitchen & bathroom scrubbing',
      'Interior glass & fixture polish',
      'Closet & under-furniture detailing',
    ],
  },
  {
    id: 'post',
    label: 'Post-Construction/Move-In',
    multiplier: 2.0,
    bullets: [
      'Construction dust extraction & HEPA vacuum',
      'Adhesive & residue removal from surfaces',
      'Full fixture, vent & trim detailing',
      'Move-in ready white-glove finish',
    ],
  },
]

const ADDONS = [
  { id: 'oven', label: 'Inside Oven Clean', price: 40 },
  { id: 'windows', label: 'Inside Window Detailing', price: 60 },
  { id: 'eco', label: 'Eco-Friendly Green Upgrade', price: 25 },
] as const

type AddonId = (typeof ADDONS)[number]['id']

export function PricingEstimator() {
  const [sqft, setSqft] = useState(1500)
  const [bedrooms, setBedrooms] = useState(2)
  const [cleanType, setCleanType] = useState<CleanType>('deep')
  const [addons, setAddons] = useState<Record<AddonId, boolean>>({
    oven: false,
    windows: false,
    eco: false,
  })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [pulseKey, setPulseKey] = useState(0)
  const priceControls = useAnimationControls()
  const cardRef = useRef<HTMLDivElement>(null)
  const firstPrice = useRef(true)

  const selectedClean = CLEAN_OPTIONS.find((c) => c.id === cleanType)!

  const { total, base, addonTotal } = useMemo(() => {
    const rawBase = sqft * 0.08 + bedrooms * 25
    const multiplied = rawBase * selectedClean.multiplier
    const addonSum = ADDONS.reduce(
      (sum, a) => sum + (addons[a.id] ? a.price : 0),
      0,
    )
    return {
      base: Math.round(multiplied),
      addonTotal: addonSum,
      total: Math.round(multiplied + addonSum),
    }
  }, [sqft, bedrooms, selectedClean.multiplier, addons])

  const checklist = useMemo(() => {
    const items = [...selectedClean.bullets]
    if (addons.oven) items.push('Inside oven deep scrub included')
    if (addons.windows) items.push('Interior window detailing included')
    if (addons.eco) items.push('Premium eco-friendly product suite')
    return items
  }, [selectedClean, addons])

  useEffect(() => {
    if (firstPrice.current) {
      firstPrice.current = false
      return
    }
    setPulseKey((k) => k + 1)
    void priceControls.start({
      scale: [1, 1.06, 1],
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    })
  }, [total, priceControls])

  const toggleAddon = (id: AddonId) => {
    setAddons((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const fireLockConfetti = () => {
    const rect = cardRef.current?.getBoundingClientRect()
    const x = rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5
    const y = rect ? (rect.top + rect.height * 0.35) / window.innerHeight : 0.55

    confetti({
      particleCount: 160,
      spread: 85,
      startVelocity: 38,
      origin: { x, y },
      colors: ['#DFBA73', '#C5A059', '#14532D', '#0A2F1D', '#FAF9F6', '#ffffff'],
    })
    confetti({
      particleCount: 50,
      spread: 100,
      scalar: 1.35,
      ticks: 220,
      origin: { x, y },
      colors: ['#DFBA73', '#C5A059'],
      shapes: ['circle'],
    })
    setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 50,
        origin: { x: 0, y: 0.75 },
        colors: ['#DFBA73', '#14532D'],
      })
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 50,
        origin: { x: 1, y: 0.75 },
        colors: ['#C5A059', '#0A2F1D'],
      })
    }, 180)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
    fireLockConfetti()
  }

  const sliderProgress = ((sqft - 500) / (5000 - 500)) * 100

  return (
    <section id="estimate" className="relative overflow-hidden bg-cream py-16 md:py-24">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
            Transparent Pricing
          </p>
          <h2 className="font-serif text-3xl font-semibold text-emerald-deep md:text-4xl">
            Interactive Pricing Estimator
          </h2>
          <p className="mt-3 text-charcoal/70">
            Adjust your home details and watch your estimate update in real time —
            then lock it in with one click.
          </p>
        </motion.div>

        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-2xl border border-gold/40 bg-white shadow-2xl shadow-emerald-deep/10"
        >
          <div className="relative overflow-hidden border-b border-gold/25 bg-gradient-to-r from-emerald-deep to-emerald px-6 py-5 md:px-8">
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  'linear-gradient(110deg, transparent 30%, rgba(223,186,115,0.35) 50%, transparent 70%)',
                backgroundSize: '200% 100%',
              }}
              animate={{ backgroundPosition: ['200% 0', '-50% 0'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />
            <h3 className="relative font-serif text-xl text-white md:text-2xl">
              Interactive Pricing Estimator
            </h3>
            <p className="relative mt-1 text-sm text-white/70">
              Instant quotes · No obligation · Satisfaction guaranteed
            </p>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center overflow-hidden px-6 py-16 text-center md:px-8 md:py-20"
              >
                <motion.div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(223,186,115,0.25),transparent_55%)]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
                <motion.div
                  className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-deep/10"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
                >
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 rounded-full border-2 border-gold/50"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: 1.8, opacity: 0 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                  />
                  <Check className="h-8 w-8 text-emerald" strokeWidth={2.5} />
                </motion.div>
                <h4 className="relative font-serif text-3xl font-semibold text-emerald-deep">
                  Estimate Locked In
                </h4>
                <p className="relative mt-3 max-w-md text-charcoal/70">
                  Thank you, <span className="font-semibold text-charcoal">{name}</span>.
                  We&apos;ve saved your{' '}
                  <span className="font-semibold text-gold-dark">
                    ${total.toLocaleString()}
                  </span>{' '}
                  estimate and will reach out at{' '}
                  <span className="font-semibold text-charcoal">{email}</span> within
                  24 hours to confirm your preferred schedule.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setName('')
                    setEmail('')
                  }}
                  className="relative mt-8 text-sm font-medium text-emerald underline-offset-4 hover:underline"
                >
                  Calculate another estimate
                </button>
                <DesignerCredit className="relative mt-6" tone="dark" />
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid lg:grid-cols-[1.15fr_0.85fr]"
              >
                <div className="space-y-8 border-b border-gold/20 p-6 md:p-8 lg:border-r lg:border-b-0">
                  <div>
                    <div className="mb-3 flex items-end justify-between gap-4">
                      <label
                        htmlFor="sqft"
                        className="text-sm font-semibold text-charcoal"
                      >
                        Home Size
                      </label>
                      <motion.p
                        key={sqft}
                        initial={{ y: 8, opacity: 0.4 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="font-serif text-2xl font-semibold text-gold-dark tabular-nums md:text-3xl"
                      >
                        {sqft.toLocaleString()}
                        <span className="ml-1 text-sm font-sans font-medium text-charcoal/50">
                          sq. ft.
                        </span>
                      </motion.p>
                    </div>
                    <input
                      id="sqft"
                      type="range"
                      min={500}
                      max={5000}
                      step={100}
                      value={sqft}
                      onChange={(e) => setSqft(Number(e.target.value))}
                      style={{
                        background: `linear-gradient(to right, #DFBA73 0%, #DFBA73 ${sliderProgress}%, #e8e4dc ${sliderProgress}%, #e8e4dc 100%)`,
                      }}
                      aria-valuetext={`${sqft} square feet`}
                    />
                    <div className="mt-2 flex justify-between text-xs text-charcoal/45">
                      <span>500</span>
                      <span>5,000</span>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-semibold text-charcoal">
                      Number of Bedrooms
                    </p>
                    <div className="flex items-center gap-4">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        whileHover={{ scale: 1.08 }}
                        disabled={bedrooms <= 1}
                        onClick={() => setBedrooms((b) => Math.max(1, b - 1))}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-deep/20 bg-cream text-emerald-deep transition-colors hover:border-gold hover:bg-gold/10 disabled:cursor-not-allowed disabled:opacity-35"
                        aria-label="Decrease bedrooms"
                      >
                        <Minus className="h-4 w-4" />
                      </motion.button>
                      <motion.span
                        key={bedrooms}
                        initial={{ scale: 0.5, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                        className="min-w-[3rem] text-center font-serif text-3xl font-semibold text-emerald-deep tabular-nums"
                      >
                        {bedrooms}
                      </motion.span>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        whileHover={{ scale: 1.08 }}
                        disabled={bedrooms >= 6}
                        onClick={() => setBedrooms((b) => Math.min(6, b + 1))}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-deep/20 bg-cream text-emerald-deep transition-colors hover:border-gold hover:bg-gold/10 disabled:cursor-not-allowed disabled:opacity-35"
                        aria-label="Increase bedrooms"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-semibold text-charcoal">
                      Clean Type
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CLEAN_OPTIONS.map((opt) => {
                        const active = cleanType === opt.id
                        return (
                          <motion.button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setCleanType(opt.id)}
                            className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                              active
                                ? 'text-emerald-deep'
                                : 'bg-cream text-charcoal/75 hover:bg-gold/15'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="cleanPill"
                                className="absolute inset-0 -z-0 rounded-full bg-gold shadow-md shadow-gold/30 ring-2 ring-gold-dark/40"
                                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                              />
                            )}
                            <span className="relative z-10">{opt.label}</span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-semibold text-charcoal">
                      Optional Add-ons
                    </p>
                    <ul className="space-y-3">
                      {ADDONS.map((addon) => {
                        const on = addons[addon.id]
                        return (
                          <li key={addon.id}>
                            <motion.button
                              type="button"
                              role="switch"
                              aria-checked={on}
                              whileTap={{ scale: 0.985 }}
                              onClick={() => toggleAddon(addon.id)}
                              className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors ${
                                on
                                  ? 'border-gold/50 bg-gold/10'
                                  : 'border-transparent bg-cream/80 hover:border-gold/30'
                              }`}
                            >
                              <span className="text-sm text-charcoal">
                                {addon.label}
                                <span className="ml-2 font-medium text-gold-dark">
                                  +${addon.price}
                                </span>
                              </span>
                              <span
                                className={`toggle-track relative h-6 w-11 shrink-0 rounded-full ${
                                  on ? 'bg-gold' : 'bg-charcoal/20'
                                }`}
                              >
                                <span
                                  className={`toggle-knob absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow ${
                                    on ? 'translate-x-5' : 'translate-x-0'
                                  }`}
                                />
                              </span>
                            </motion.button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>

                <div className="relative overflow-hidden bg-cream/50 p-6 md:sticky md:top-20 md:self-start md:p-8">
                  {/* Price impact flash */}
                  <AnimatePresence>
                    <motion.div
                      key={pulseKey}
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(223,186,115,0.35),transparent_55%)]"
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                    />
                  </AnimatePresence>

                  <p className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
                    Your Estimate
                  </p>
                  <div className="relative mt-2 inline-flex items-baseline gap-1">
                    <motion.div
                      animate={priceControls}
                      className="relative"
                    >
                      <AnimatedNumber
                        value={total}
                        className="font-serif text-5xl font-semibold text-emerald-deep tabular-nums md:text-6xl"
                      />
                      <AnimatePresence>
                        {pulseKey > 0 && (
                          <motion.span
                            key={`ring-${pulseKey}`}
                            aria-hidden
                            className="pointer-events-none absolute -inset-3 rounded-xl border border-gold/60"
                            initial={{ opacity: 0.8, scale: 0.92 }}
                            animate={{ opacity: 0, scale: 1.15 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.55 }}
                          />
                        )}
                      </AnimatePresence>
                    </motion.div>
                    <motion.span
                      key={`spark-${pulseKey}`}
                      initial={{ opacity: 0, scale: 0, rotate: -20 }}
                      animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.8], rotate: 12 }}
                      transition={{ duration: 0.55 }}
                      className="text-gold"
                      aria-hidden
                    >
                      <Sparkles className="h-5 w-5" />
                    </motion.span>
                  </div>
                  <p className="mt-1 text-sm text-charcoal/55">
                    Base service ${base.toLocaleString()}
                    {addonTotal > 0 && <> · Add-ons +${addonTotal}</>}
                  </p>

                  <div className="mt-6 rounded-xl border border-gold/30 bg-white p-4 shadow-sm">
                    <p className="mb-3 text-xs font-semibold tracking-wider text-charcoal/50 uppercase">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-2.5">
                      <AnimatePresence mode="popLayout">
                        {checklist.map((item) => (
                          <motion.li
                            key={item}
                            layout
                            initial={{ opacity: 0, x: -12, height: 0 }}
                            animate={{ opacity: 1, x: 0, height: 'auto' }}
                            exit={{ opacity: 0, x: 12 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                            className="flex gap-2.5 text-sm leading-snug text-charcoal/80"
                          >
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-deep/10">
                              <Check className="h-2.5 w-2.5 text-emerald" strokeWidth={3} />
                            </span>
                            {item}
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                    <label className="block">
                      <span className="sr-only">Your Name</span>
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-emerald-deep/15 bg-white px-4 py-3 text-sm outline-none transition-shadow placeholder:text-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                      />
                    </label>
                    <label className="block">
                      <span className="sr-only">Email</span>
                      <input
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-emerald-deep/15 bg-white px-4 py-3 text-sm outline-none transition-shadow placeholder:text-charcoal/40 focus:border-gold focus:ring-2 focus:ring-gold/30"
                      />
                    </label>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.025, boxShadow: '0 12px 30px rgba(197,160,89,0.45)' }}
                      whileTap={{ scale: 0.97 }}
                      className="relative w-full overflow-hidden rounded-lg bg-gold px-5 py-3.5 text-sm font-bold tracking-wide text-emerald-deep shadow-md shadow-gold/30"
                    >
                      <span className="shine-sweep pointer-events-none absolute inset-0" aria-hidden />
                      <span className="relative">Lock In This Estimate</span>
                    </motion.button>
                  </form>
                  <p className="mt-3 text-center text-[11px] text-charcoal/45">
                    No payment required · Estimate valid for 14 days
                  </p>
                  <DesignerCredit className="mt-4 text-center" tone="dark" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
