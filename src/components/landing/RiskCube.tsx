import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../../utils/motion'

const RiskCube = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return
    if (window.innerWidth < 768) return // Disable on mobile

    const container = mountRef.current
    let width = 220
    let height = 220
    let animationId: number

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 4.5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const ambientLight = new THREE.AmbientLight(0xea580c, 0.15)
    scene.add(ambientLight)

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8)
    dirLight.position.set(2, 2, 2)
    scene.add(dirLight)

    // Setup materials w/ OffscreenCanvas
    const createFaceTexture = (topLabel: string, value: string, bottomLabel: string) => {
      const canvas = document.createElement('canvas')
      canvas.width = 256
      canvas.height = 256
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.fillStyle = '#1c0d0d'
        ctx.fillRect(0, 0, 256, 256)
        
        ctx.fillStyle = '#ea580c'
        ctx.font = 'bold 20px "Inter", sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(topLabel, 128, 60)

        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 74px "Inter", sans-serif'
        ctx.fillText(value, 128, 145)

        ctx.fillStyle = '#666666'
        ctx.font = '16px "Inter", sans-serif'
        ctx.fillText(bottomLabel, 128, 205)
      }
      return new THREE.CanvasTexture(canvas)
    }

    const faces = [
      { top: "NOVA SCALE", val: "Gr. 4", bot: "HIGH RISK" },
      { top: "NIGHTSCORE", val: "88", bot: "MODERATE" },
      { top: "CIRCADIAN", val: "+2H", bot: "SHIFT" },
      { top: "GLUCOSE", val: "140", bot: "PEAK" },
      { top: "NCD PROB.", val: "94%", bot: "CRITICAL" },
      { top: "VOLUME", val: "1.2M", bot: "ORDERS" }
    ]

    const materials = faces.map(f => new THREE.MeshPhongMaterial({ 
      map: createFaceTexture(f.top, f.val, f.bot) 
    }))

    const boxGeo = new THREE.BoxGeometry(1.6, 1.6, 1.6)
    const cube = new THREE.Mesh(boxGeo, materials)
    scene.add(cube)

    const edges = new THREE.EdgesGeometry(boxGeo)
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xea580c, opacity: 0.4, transparent: true }))
    cube.add(line)

    let isHovered = false
    let currentSpeedX = 0.004
    let currentSpeedY = 0.006
    let currentScale = 1.0

    const handleMouseEnter = () => { isHovered = true }
    const handleMouseLeave = () => { isHovered = false }

    container.addEventListener('mouseenter', handleMouseEnter)
    container.addEventListener('mouseleave', handleMouseLeave)

    let paused = false
    const io = new IntersectionObserver((entries) => {
      paused = !entries[0].isIntersecting
    })
    io.observe(container)

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      if (paused) return

      if (!prefersReducedMotion) {
        const targetSpeedX = isHovered ? 0.0008 : 0.004
        const targetSpeedY = isHovered ? 0.0008 : 0.006
        const targetScale = isHovered ? 1.07 : 1.0

        currentSpeedX += (targetSpeedX - currentSpeedX) * 0.1
        currentSpeedY += (targetSpeedY - currentSpeedY) * 0.1
        currentScale += (targetScale - currentScale) * 0.1

        cube.rotation.x += currentSpeedX
        cube.rotation.y += currentSpeedY
        cube.scale.set(currentScale, currentScale, currentScale)
      } else {
        cube.rotation.set(0.4, 0.5, 0)
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      io.disconnect()
      container.removeEventListener('mouseenter', handleMouseEnter)
      container.removeEventListener('mouseleave', handleMouseLeave)
      
      boxGeo.dispose()
      materials.forEach(m => {
        if (m.map) m.map.dispose()
        m.dispose()
      })
      edges.dispose()
      line.material.dispose()
      renderer.dispose()
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div 
      ref={mountRef} 
      style={{ width: 220, height: 220 }}
      className="mx-auto lg:mx-0 cursor-pointer"
    />
  )
}

export default RiskCube
