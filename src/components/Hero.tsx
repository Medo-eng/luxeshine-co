import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import { useRef } from 'react'
import { MagneticLink, RevealWords, useTilt } from './MotionBits'
import { DesignerCredit } from './DesignerCredit'

const HERO_IMG =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'

const floatParticles = [
  { top: '12%', left: '8%', size: 6, delay: 0 },
  { top: '28%', left: '78%', size: 4, delay: 0.4 },
  { top: '62%', left: '6%', size: 5, delay: 0.8 },
  { top: '78%', left: '88%', size: 3, delay: 1.2 },
  { top: '45%', left: '92%', size: 7, delay: 0.2 },
]

export function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const fadeOut = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const { ref: tiltRef, rotateX, rotateY, glareBg, onMove, onLeave } = useTilt(9)

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream pt-24 md:pt-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 20% 40%, rgba(223,186,115,0.2), transparent), radial-gradient(ellipse 60% 40% at 85% 20%, rgba(20,83,45,0.1), transparent)',
        }}
        aria-hidden
      />

      {floatParticles.map((p, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-gold/40"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 12px rgba(223,186,115,0.5)',
          }}
          animate={{ y: [0, -18, 0], opacity: [0.25, 0.7, 0.25] }}
          transition={{
            duration: 4 + i,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <motion.div
        style={{ opacity: fadeOut }}
        className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-6 md:grid-cols-2 md:gap-14 md:px-8 md:pb-24 md:pt-10"
      >
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 12, letterSpacing: '0.4em' }}
            animate={
              ready
                ? { opacity: 1, y: 0, letterSpacing: '0.22em' }
                : { opacity: 0, y: 12, letterSpacing: '0.4em' }
            }
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-gold-dark uppercase sm:text-xs"
          >
            Premium Home Care for Discerning Homes
          </motion.p>

          <RevealWords
            text="Your Home, Restored to Pristine Perfection."
            delay={0.12}
            ready={ready}
            className="font-serif text-[2.35rem] leading-[1.12] font-semibold text-emerald-deep sm:text-5xl md:text-[3.35rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-5 max-w-lg text-base leading-relaxed font-light text-charcoal/80 md:text-lg"
          >
            No templates. No rushed jobs. We deliver meticulous, hotel-grade cleaning
            customized to your schedule, backed by a 100% satisfaction guarantee. Zero
            contract lock-ins.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-8"
          >
            <MagneticLink
              href="#estimate"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-md bg-emerald-deep px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-deep/25"
            >
              <span className="shine-sweep pointer-events-none absolute inset-0" aria-hidden />
              Calculate Your Instant Quote
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight className="h-4 w-4" aria-hidden />
              </motion.span>
            </MagneticLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-8 flex items-center gap-3"
          >
            <div className="flex items-center gap-0.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={ready ? { scale: 1, rotate: 0 } : { scale: 0 }}
                  transition={{
                    delay: 1.1 + i * 0.08,
                    type: 'spring',
                    stiffness: 400,
                    damping: 14,
                  }}
                >
                  <Star className="h-4 w-4 fill-gold text-gold" strokeWidth={0} />
                </motion.span>
              ))}
            </div>
            <p className="text-sm text-charcoal/70">
              Rated <span className="font-semibold text-charcoal">4.9/5</span> stars by{' '}
              <span className="font-semibold text-charcoal">250+</span> homeowners in the US.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-5"
          >
            <DesignerCredit tone="dark" />
          </motion.div>
        </div>

        <div className="order-1 [perspective:1200px] md:order-2">
          <motion.div style={{ y: parallaxY }} className="will-change-transform">
            <motion.div
              ref={tiltRef}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, clipPath: 'inset(14% 14% 14% 14% round 24px)' }}
              animate={
                ready
                  ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }
                  : { opacity: 0, clipPath: 'inset(14% 14% 14% 14% round 24px)' }
              }
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-2xl shadow-emerald-deep/20 sm:aspect-[5/6] md:aspect-[4/5]"
            >
              <motion.img
                src={HERO_IMG}
                alt="Sun-lit minimalist living room with white sofa and natural light"
                width={1200}
                height={1500}
                className="h-full w-full object-cover"
                fetchPriority="high"
                decoding="async"
                initial={{ scale: 1.28 }}
                animate={ready ? { scale: 1.06 } : { scale: 1.28 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              />

              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%)',
                  backgroundSize: '200% 100%',
                }}
                animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: 'easeInOut',
                }}
              />

              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-overlay"
                style={{ background: glareBg }}
              />

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-deep/30 via-transparent to-transparent"
                aria-hidden
              />

              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={
                  ready
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 24, scale: 0.92 }
                }
                transition={{ delay: 0.85, type: 'spring', stiffness: 200, damping: 16 }}
                className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/60 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-sm sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-[240px]"
              >
                <p className="text-sm font-medium text-emerald-deep">
                  <motion.span
                    className="mr-1.5 inline-block text-gold-dark"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    aria-hidden
                  >
                    ✓
                  </motion.span>
                  100% Eco-Friendly Materials Used.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
