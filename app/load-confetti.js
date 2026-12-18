'use client'

import { useEffect, useState } from 'react'
import Confetti from 'react-confetti'

export default function LoadConfetti() {
  const [size, setSize] = useState(null)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (finished || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [finished])

  if (!size || finished) return null

  return (
    <Confetti
      {...size}
      aria-hidden="true"
      recycle={false}
      tweenDuration={350}
      onConfettiComplete={() => setFinished(true)}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}
    />
  )
}
