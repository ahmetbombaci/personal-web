'use client'

import { motion } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

export default function RadialGauge({
  skill,
  level,
  size = 120,
  strokeWidth = 8
}) {
  const [progress, setProgress] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const center = size / 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  useEffect(() => {
    if (!isInView) return

    let startTime
    let animationFrame

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const elapsed = currentTime - startTime
      const duration = 1500 // 1.5 seconds

      const progressValue = Math.min((elapsed / duration) * level, level)
      setProgress(progressValue)

      if (elapsed < duration) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isInView, level])

  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.75rem',
      }}
    >
      <svg
        width={size}
        height={size}
        style={{ transform: 'rotate(-90deg)' }}
      >
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="var(--border-color)"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress circle */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          stroke="var(--accent-primary)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            transition: 'stroke-dashoffset 0.1s ease-out',
          }}
        />

        {/* Center text */}
        <text
          x={center}
          y={center}
          textAnchor="middle"
          dominantBaseline="central"
          style={{
            fontSize: '1.25rem',
            fontWeight: 600,
            fill: 'var(--text-primary)',
            transform: 'rotate(90deg)',
            transformOrigin: 'center',
          }}
        >
          {Math.round(progress)}%
        </text>
      </svg>

      <div
        style={{
          fontSize: '0.9rem',
          fontWeight: 500,
          color: 'var(--text-secondary)',
          textAlign: 'center',
        }}
      >
        {skill}
      </div>
    </div>
  )
}
