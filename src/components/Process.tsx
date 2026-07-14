import { motion, useScroll, useTransform } from 'framer-motion'
import { ClipboardList, Sparkles, CalendarCheck } from 'lucide-react'
import { useRef } from 'react'
import { DesignerCredit } from './DesignerCredit'

const steps = [
  {
    icon: ClipboardList,
    title: 'Share Your Space',
    body: 'Use our estimator or book a brief walkthrough. We map square footage, surfaces, and priorities — never a one-size checklist.',
  },
  {
    icon: CalendarCheck,
    title: 'Schedule with Precision',
    body: 'Pick a window that fits your life. Our vetted specialists arrive on time, fully supplied, and briefed on your home.',
  },
  {
    icon: Sparkles,
    title: 'Hotel-Grade Finish',
    body: 'Every pass is inspected against our white-glove standard. If anything falls short, we return — on us.',
  },
]

export function Process() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 50%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" ref={ref} className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-3 text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
            Our Process
          </p>
          <h2 className="font-serif text-3xl font-semibold text-emerald-deep md:text-4xl">
            Meticulous care, made simple.
          </h2>
          <p className="mt-3 text-charcoal/70">
            Three steps from inquiry to immaculate — with zero friction and full
            transparency.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting gold line (desktop) */}
          <div
            className="pointer-events-none absolute top-7 right-[16%] left-[16%] hidden h-px bg-emerald-deep/10 md:block"
            aria-hidden
          >
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-gold via-gold-dark to-gold"
              style={{ scaleX: lineScale }}
            />
          </div>

          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative text-center md:text-left"
              >
                <motion.div
                  whileHover={{ y: -6, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-deep/8 text-emerald shadow-sm"
                >
                  <step.icon className="h-6 w-6" strokeWidth={1.75} />
                </motion.div>
                <p className="mb-2 font-serif text-sm tracking-widest text-gold-dark">
                  0{i + 1}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-emerald-deep">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70 md:text-base">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-14 text-center">
          <DesignerCredit tone="dark" />
        </div>
      </div>
    </section>
  )
}
