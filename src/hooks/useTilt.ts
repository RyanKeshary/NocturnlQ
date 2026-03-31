import { useEffect, RefObject } from 'react'

export function useTilt(ref: RefObject<HTMLElement | null>, options?: { disabled?: boolean }) {
  useEffect(() => {
    if (!ref.current || options?.disabled) return
    const el = ref.current

    // Make sure elements have a shine div added separately
    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 2
      el.style.transform = `
        perspective(700px)
        rotateX(${-y * 7}deg)
        rotateY(${x * 7}deg)
        translateZ(4px)
      `
      
      const shine = el.querySelector('.shine') as HTMLElement
      if (shine) {
        shine.style.background = `radial-gradient(circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(255,255,255,0.06) 0%, transparent 60%)`
      }
    }

    const handleMouseLeave = () => {
      el.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateZ(0)'
      const shine = el.querySelector('.shine') as HTMLElement
      if (shine) {
        shine.style.background = 'transparent'
      }
    }

    el.style.transition = 'transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)'

    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [ref, options?.disabled])
}
