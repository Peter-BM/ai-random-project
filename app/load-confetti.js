'use client'

import { useEffect, useState } from 'react'

export default function LoadConfetti() {
  const [Confetti, setConfetti] = useState(null)
  const [size, setSize] = useState(null)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (finished) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    let cancelled = false

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }

    import('react-confetti').then(
      ({ default: ConfettiComponent }) => {
        if (cancelled || reducedMotion.matches) return

        updateSize()
        setConfetti(() => ConfettiComponent)
        window.addEventListener('resize', updateSize)
      },
      () => {
        // The homepage can still render if the animation fails to load.
      },
    )

    return () => {
      cancelled = true
      window.removeEventListener('resize', updateSize)
    }
  }, [finished])

  if (!Confetti || !size || finished) return null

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
