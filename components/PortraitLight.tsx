import { motion, useSpring } from 'framer-motion'
import { useEffect } from 'react'

const follow = { stiffness: 85, damping: 22 }

export function PortraitLight() {
  const x = useSpring(0, follow)
  const y = useSpring(0, follow)
  const opacity = useSpring(0, { stiffness: 65, damping: 18 })

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX)
      y.set(event.clientY)
      opacity.set(1)
    }
    const hide = () => opacity.set(0)

    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [x, y, opacity])

  return (
    <motion.div
      className="portraitLight"
      aria-hidden="true"
      style={{ x, y, opacity }}
    />
  )
}
