import { useEffect, useRef, useState } from 'react'

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  initialVisible = false,
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(initialVisible)

  useEffect(() => {
    if (initialVisible) return

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [initialVisible])

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`preserve-3d ${
        isVisible ? 'reveal-3d-visible' : 'reveal-3d-hidden'
      } ${className}`}
    >
      {children}
    </div>
  )
}
