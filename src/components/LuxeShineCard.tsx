/**
 * LuxeShine portfolio preview card
 * ----------------------------------------
 * Drop this into your portfolio. On hover, the emerald curtain
 * entrance plays ONLY inside this card's bounds (overflow: hidden).
 *
 * Requires: framer-motion, Tailwind (or equivalent utility classes)
 *
 * Usage:
 *   <LuxeShineCard href="https://YOUR_LIVE_DEMO_URL" />
 */

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const PREVIEW_IMG =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80'

type LuxeShineCardProps = {
  href?: string
  className?: string
  /** Shown as the card label under / beside the preview */
  title?: string
  subtitle?: string
}

export function LuxeShineCard({
  href = 'https://github.com/Medo-eng/luxeshine-co',
  className = '',
  title = 'LuxeShine Co.',
  subtitle = 'Luxury cleaning landing page · React + Framer Motion',
}: LuxeShineCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA73] focus-visible:ring-offset-2 ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={`${title} — open project`}
    >
      {/* Card frame — ALL reveal motion is clipped here */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#0A2F1D]/12 bg-[#FAF9F6] shadow-lg shadow-[#0A2F1D]/10"
        style={{ isolation: 'isolate' }}
      >
        {/* Base preview (always under the curtains) */}
        <img
          src={PREVIEW_IMG}
          alt=""
          width={900}
          height={675}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          decoding="async"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A2F1D]/55 via-transparent to-transparent"
          aria-hidden
        />

        {/* Idle brand watermark (fades when hover reveal plays) */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0A2F1D]/75 px-4 text-center backdrop-blur-[2px]"
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.25 }}
        >
          <p className="font-serif text-xl tracking-[0.22em] text-[#DFBA73] sm:text-2xl">
            LUXESHINE
          </p>
          <p className="mt-2 text-[10px] tracking-[0.28em] text-white/45 uppercase">
            Hover to enter
          </p>
        </motion.div>

        {/* Curtain entrance — confined to this box */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              key="reveal"
              className="absolute inset-0 z-20 overflow-hidden"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Left curtain */}
              <motion.div
                className="absolute inset-y-0 left-0 w-1/2 bg-[#0A2F1D]"
                initial={{ x: 0 }}
                animate={{ x: '-100%' }}
                exit={{ x: 0 }}
                transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.55 }}
              />
              {/* Right curtain */}
              <motion.div
                className="absolute inset-y-0 right-0 w-1/2 bg-[#0A2F1D]"
                initial={{ x: 0 }}
                animate={{ x: '100%' }}
                exit={{ x: 0 }}
                transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.55 }}
              />

              {/* Center lockup (fades before curtains finish parting) */}
              <motion.div
                className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center"
                initial={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.94, 1, 1, 1.04],
                  filter: ['blur(6px)', 'blur(0px)', 'blur(0px)', 'blur(8px)'],
                }}
                transition={{ duration: 1.25, times: [0, 0.2, 0.55, 1], ease: 'easeOut' }}
              >
                <p className="font-serif text-lg tracking-[0.24em] text-[#DFBA73] sm:text-xl md:text-2xl">
                  LUXESHINE
                </p>
                <motion.div
                  className="mx-auto mt-3 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#DFBA73] to-transparent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.15, duration: 0.45 }}
                />
                <p className="mt-2 text-[9px] tracking-[0.28em] text-white/45 uppercase">
                  Pristine by design
                </p>
                <p className="mt-4 text-[11px] text-white/55">
                  Developed and designed by:{' '}
                  <span className="font-medium text-[#DFBA73]">mohamed naser</span>
                </p>
              </motion.div>

              {/* Gold seam flash */}
              <motion.div
                className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#DFBA73]"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: [0, 1, 0], scaleY: [0, 1, 1] }}
                transition={{ duration: 0.9, times: [0, 0.35, 1], delay: 0.1 }}
                style={{ boxShadow: '0 0 24px 4px rgba(223,186,115,0.5)' }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Caption outside the media box */}
      <div className="mt-3 px-0.5">
        <h3 className="text-base font-semibold tracking-tight text-[#1C1C1C]">{title}</h3>
        <p className="mt-0.5 text-sm text-[#1C1C1C]/55">{subtitle}</p>
        <p className="mt-1 text-xs text-[#1C1C1C]/40">
          Developed and designed by:{' '}
          <span className="font-medium text-[#C5A059]">mohamed naser</span>
        </p>
      </div>
    </a>
  )
}

export default LuxeShineCard
