'use client'

import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

export default function AnimatedNumber({
  value,
  duration = 2000,
  suffix = '',
  prefix = '',
  decimals = 0
}) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime
    let animationFrame

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(value)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isInView, value, duration])

  const formattedCount = decimals > 0 ? count.toFixed(decimals) : count

  return (
    <span ref={ref}>
      {prefix}{formattedCount}{suffix}
    </span>
  )
}
