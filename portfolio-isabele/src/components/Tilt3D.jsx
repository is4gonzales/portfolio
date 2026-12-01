import { useRef, useState } from 'react'

/**
 * Inclinação 3D interativa (rotateX / rotateY limitados a ±6deg) acompanhando o cursor.
 */
export function Tilt3D({ children, className = '', maxTilt = 6 }) {
  const containerRef = useRef(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false })

  function canTilt() {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false
    }
    if (window.matchMedia('(pointer: coarse)').matches) {
      return false
    }
    return window.innerWidth >= 640
  }

  function handleMouseMove(event) {
    if (!canTilt()) return
    const node = containerRef.current
    if (!node) return

    const rect = node.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1

    const rotateX = Number((-y * maxTilt).toFixed(2))
    const rotateY = Number((x * maxTilt).toFixed(2))

    setTilt({ rotateX, rotateY, active: true })
  }

  function handleMouseLeave() {
    if (!tilt.active && tilt.rotateX === 0 && tilt.rotateY === 0) return
    setTilt({ rotateX: 0, rotateY: 0, active: false })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: tilt.active
          ? 'transform 120ms ease-out'
          : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`preserve-3d ${className}`}
    >
      {children}
    </div>
  )
}
