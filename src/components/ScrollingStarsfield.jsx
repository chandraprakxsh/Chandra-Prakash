import { useEffect, useRef, useState } from 'react'
import Starsfield from '../framer/Starsfield'

export default function ScrollingStarsfield({
  bgColor,
  starColor,
  starCount,
  starSize,
  twinkle,
  baseSpeed = 0.09,
  baseTrail = 0.0,
}) {
  const [speed, setSpeed] = useState(baseSpeed)
  const [trail, setTrail] = useState(baseTrail)

  const scrollDeltaRef = useRef(0)
  const lastScrollYRef = useRef(typeof window !== 'undefined' ? window.scrollY : 0)
  const velocityRef = useRef(0)
  
  const speedRef = useRef(baseSpeed)
  const trailRef = useRef(baseTrail)
  
  const lastRenderedSpeedRef = useRef(baseSpeed)
  const lastRenderedTrailRef = useRef(baseTrail)

  useEffect(() => {
    if (typeof window === 'undefined') return
    lastScrollYRef.current = window.scrollY
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const diff = Math.abs(currentScrollY - lastScrollYRef.current)
      scrollDeltaRef.current += diff
      lastScrollYRef.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    let rafId
    let lastTime = performance.now()

    const updateLoop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const delta = scrollDeltaRef.current
      scrollDeltaRef.current = 0

      const instantVelocity = dt > 0 ? delta / dt : 0
      velocityRef.current += (instantVelocity - velocityRef.current) * Math.min(1, dt * 10)

      const maxWarpVelocity = 1500
      const warpFactor = Math.min(1, velocityRef.current / maxWarpVelocity)

      const maxWarpSpeed = 1.8
      const maxWarpTrail = 0.8

      const targetSpeed = baseSpeed + (maxWarpSpeed - baseSpeed) * warpFactor
      const targetTrail = baseTrail + (maxWarpTrail - baseTrail) * warpFactor

      speedRef.current += (targetSpeed - speedRef.current) * Math.min(1, dt * 8)
      trailRef.current += (targetTrail - trailRef.current) * Math.min(1, dt * 8)

      // Only set state if values have changed meaningfully to prevent excessive renders
      if (Math.abs(speedRef.current - lastRenderedSpeedRef.current) > 0.03 || 
          Math.abs(trailRef.current - lastRenderedTrailRef.current) > 0.03) {
        lastRenderedSpeedRef.current = speedRef.current
        lastRenderedTrailRef.current = trailRef.current
        setSpeed(speedRef.current)
        setTrail(trailRef.current)
      }

      rafId = requestAnimationFrame(updateLoop)
    }

    rafId = requestAnimationFrame(updateLoop)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [baseSpeed, baseTrail])

  return (
    <Starsfield
      bgColor={bgColor}
      starColor={starColor}
      starCount={starCount}
      speed={speed}
      starSize={starSize}
      twinkle={twinkle}
      trail={trail}
    />
  )
}
