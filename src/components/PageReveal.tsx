import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { DesignerCredit } from './DesignerCredit'

interface PageRevealProps {
  onComplete: () => void
}

export function PageReveal({ onComplete }: PageRevealProps) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShow(false)
      onComplete()
      return
    }
    const hide = window.setTimeout(() => setShow(false), 2600)
    const done = window.setTimeout(() => onComplete(), 3150)
    return () => {
      window.clearTimeout(hide)
      window.clearTimeout(done)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-emerald-deep"
            exit={{ x: '-100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-emerald-deep"
            exit={{ x: '100%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="font-serif text-3xl tracking-[0.28em] text-gold sm:text-4xl md:text-5xl"
              initial={{ letterSpacing: '0.5em', opacity: 0 }}
              animate={{ letterSpacing: '0.28em', opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              LUXESHINE
            </motion.p>
            <motion.div
              className="mx-auto mt-4 h-px origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
            />
            <motion.p
              className="mt-3 text-[10px] font-medium tracking-[0.35em] text-white/50 uppercase"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Pristine by design
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className="mt-6"
            >
              <DesignerCredit tone="on-dark" className="text-xs sm:text-sm" />
            </motion.div>
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: [0, 1, 0], scaleY: [0, 1, 1] }}
            transition={{ duration: 1.1, times: [0, 0.4, 1] }}
            style={{ boxShadow: '0 0 40px 8px rgba(223,186,115,0.55)' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
