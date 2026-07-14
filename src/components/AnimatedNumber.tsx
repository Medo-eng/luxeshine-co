import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring, motion, useTransform } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  prefix?: string
  className?: string
}

export function AnimatedNumber({ value, prefix = '$', className = '' }: AnimatedNumberProps) {
  const motionValue = useMotionValue(value)
  const spring = useSpring(motionValue, { stiffness: 120, damping: 18, mass: 0.55 })
  const display = useTransform(spring, (latest) =>
    `${prefix}${Math.round(latest).toLocaleString('en-US')}`,
  )
  const prev = useRef(value)

  useEffect(() => {
    if (prev.current !== value) {
      motionValue.set(value)
      prev.current = value
    }
  }, [value, motionValue])

  return <motion.span className={className}>{display}</motion.span>
}
