import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../../utils/motion'

const CtaParticles = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return
    const container = mountRef.current
    let width = container.clientWidth
    let height = container.clientHeight
    let animationId: number

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const particleCount = window.innerWidth < 768 ? 80 : 300
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const origins = new Float32Array(particleCount * 3)
    const targets = new Float32Array(particleCount * 3) // Center 0,0,0

    for (let i = 0; i < particleCount * 3; i += 3) {
      const x = (Math.random() - 0.5) * 16
      const y = (Math.random() - 0.5) * 8
      const z = (Math.random() - 0.5) * 4

      positions[i] = x
      positions[i+1] = y
      positions[i+2] = z

      origins[i] = x
      origins[i+1] = y
      origins[i+2] = z

      targets[i] = 0
      targets[i+1] = 0
      targets[i+2] = 0
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    
    // Store attributes for tweening
    const positionAttr = geometry.attributes.position as THREE.BufferAttribute

    const material = new THREE.PointsMaterial({
      size: 0.05,
      color: 0xea580c,
      transparent: true,
      opacity: 0.5
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // State mechanics
    const stateObj = { progress: 0 } // 0 = origin, 1 = target

    // Animation function
    const updatePositions = () => {
      for (let i = 0; i < particleCount * 3; i++) {
        positionAttr.array[i] = THREE.MathUtils.lerp(
          origins[i], 
          targets[i], 
          stateObj.progress
        )
      }
      positionAttr.needsUpdate = true
    }

    let paused = false
    const io = new IntersectionObserver((entries) => {
      paused = !entries[0].isIntersecting
    })
    io.observe(container)

    let tl: gsap.core.Timeline

    if (!prefersReducedMotion) {
      tl = gsap.timeline({
        paused: true,
        onUpdate: updatePositions,
        repeat: -1
      })

      // CONVERGING
      tl.to(stateObj, {
        progress: 1,
        duration: 1.8,
        ease: 'power4.inOut'
      })
      // EXPLODING
      .to(stateObj, {
        progress: 0,
        duration: 1.2,
        ease: 'power2.out'
      })
    }

    ScrollTrigger.create({
      trigger: container,
      start: 'top 60%',
      onEnter: () => {
        if (tl && tl.paused() && !prefersReducedMotion) {
          tl.play()
        }
      }
    })

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      if (paused) return

      if (!prefersReducedMotion) {
        particles.rotation.y += 0.001
      }
      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      width = container.clientWidth
      height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      io.disconnect()

      if (tl) tl.kill()
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === container) t.kill()
      })
      
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div 
      ref={mountRef} 
      className="absolute inset-0 z-0 pointer-events-none"
    />
  )
}

export default CtaParticles
