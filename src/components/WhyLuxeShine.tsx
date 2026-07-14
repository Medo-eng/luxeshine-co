import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Leaf, ShieldCheck, Clock, BadgeCheck } from 'lucide-react'
import { useRef, type MouseEvent } from 'react'
import { DesignerCredit } from './DesignerCredit'

const IMG =
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80'

const reasons = [
  {
    icon: Leaf,
    title: 'Eco-luxury products',
    body: 'Plant-based formulas that protect finishes, pets, and indoor air — without sacrificing a pristine shine.',
  },
  {
    icon: ShieldCheck,
    title: '100% satisfaction guarantee',
    body: "If a detail isn't right, we fix it. No arguments, no fine print — just accountability.",
  },
  {
    icon: Clock,
    title: 'Flexible, contract-free',
    body: 'Book once or on a cadence. Pause anytime. Luxury service should never lock you in.',
  },
  {
    icon: BadgeCheck,
    title: 'Background-checked pros',
    body: 'Specialists are vetted, insured, and trained to hotel standards before they step into your home.',
  },
]

export function WhyLuxeShine() {
  const sectionRef = useRef<HTMLElement>(null)
  const mx = useMotionValue(0.7)
  const my = useMotionValue(0.5)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const glowX = useTransform(sx, (v) => v * 100)
  const glowY = useTransform(sy, (v) => v * 100)
  const glowBg = useMotionTemplate`radial-gradient(ellipse 45% 50% at ${glowX}% ${glowY}%, rgba(223,186,115,0.28), transparent 70%)`

  const onMove = (e: MouseEvent) => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }

  return (
    <section
      id="why"
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative overflow-hidden bg-emerald-deep py-16 md:py-24"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{ background: glowBg }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 text-[11px] font-semibold tracking-[0.2em] text-gold uppercase"
          >
            Why LuxeShine
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl font-semibold text-white md:text-4xl"
          >
            Clean that feels like a five-star stay — every time.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-white/65"
          >
            Discerning homes deserve more than a rushed checklist. We pair
            craftsmanship with care so every surface earns its quiet glow.
          </motion.p>

          <ul className="mt-10 space-y-6">
            {reasons.map((r, i) => (
              <motion.li
                key={r.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                whileHover={{ x: 6 }}
                className="flex gap-4"
              >
                <motion.span
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                  transition={{ duration: 0.45 }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold"
                >
                  <r.icon className="h-5 w-5" strokeWidth={1.75} />
                </motion.span>
                <div>
                  <h3 className="font-semibold text-white">{r.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{r.body}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <DesignerCredit className="mt-10" tone="on-dark" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotateY: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative [perspective:1000px]"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl shadow-black/30"
          >
            <motion.img
              src={IMG}
              alt="Bright modern bedroom with crisp linens and natural light"
              width={1000}
              height={1250}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              initial={{ scale: 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, type: 'spring', stiffness: 180, damping: 16 }}
            className="absolute -bottom-4 -left-2 rounded-xl border border-gold/40 bg-white px-5 py-4 shadow-xl sm:-left-6 sm:bottom-8"
          >
            <motion.p
              className="font-serif text-2xl font-semibold text-emerald-deep"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              4.9
            </motion.p>
            <p className="text-xs text-charcoal/60">Average homeowner rating</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
