import { useRef, type MouseEvent as ReactMouseEvent } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'

export function MagneticLink({
  children,
  className = '',
  strength = 0.35,
  href,
}: {
  children: React.ReactNode
  className?: string
  strength?: number
  href: string
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.35 })
  const y = useSpring(my, { stiffness: 220, damping: 18, mass: 0.35 })

  const handleMove = (e: ReactMouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    my.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      className={className}
    >
      {children}
    </motion.a>
  )
}

export function RevealWords({
  text,
  className = '',
  delay = 0,
  ready = true,
  as: Tag = 'h1',
}: {
  text: string
  className?: string
  delay?: number
  ready?: boolean
  as?: 'h1' | 'h2' | 'p'
}) {
  const words = text.split(' ')
  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '115%', rotate: 3 }}
            animate={ready ? { y: 0, rotate: 0 } : { y: '115%', rotate: 3 }}
            transition={{
              duration: 0.75,
              delay: delay + i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function useTilt(strength = 10) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 160, damping: 22 })
  const rotateY = useSpring(ry, { stiffness: 160, damping: 22 })
  const glareX = useTransform(ry, [-strength, strength], [20, 80])
  const glareY = useTransform(rx, [-strength, strength], [80, 20])
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.45), transparent 45%)`

  const onMove = (e: ReactMouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    ry.set((px - 0.5) * strength * 2)
    rx.set((0.5 - py) * strength * 2)
  }

  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return { ref, rotateX, rotateY, glareBg, onMove, onLeave }
}
