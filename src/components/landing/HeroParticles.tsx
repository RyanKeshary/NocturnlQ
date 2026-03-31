import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../../utils/motion'

const HeroParticles = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return
    if (window.innerWidth < 768) return // Disable on mobile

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
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xea580c, 1.2)
    pointLight.position.set(3, 3, 3)
    scene.add(pointLight)

    const group = new THREE.Group()
    scene.add(group)

    const nodeGeometry = new THREE.SphereGeometry(0.06, 8, 8)
    const nodeMaterial = new THREE.MeshPhongMaterial({
      color: 0xea580c,
      transparent: true,
      opacity: 0.7
    })

    const positions: THREE.Vector3[] = []
    const nodeCount = 60

    for (let i = 0; i < nodeCount; i++) {
      const mesh = new THREE.Mesh(nodeGeometry, nodeMaterial)
      mesh.position.set(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6
      )
      group.add(mesh)
      positions.push(mesh.position)
    }

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.06
    })

    const lineGeometry = new THREE.BufferGeometry()
    const linePositions: number[] = []

    for (let i = 0; i < positions.length; i++) {
      const p1 = positions[i]
      const distances: { dist: number; index: number }[] = []
      
      for (let j = 0; j < positions.length; j++) {
        if (i !== j) {
          distances.push({ dist: p1.distanceTo(positions[j]), index: j })
        }
      }
      distances.sort((a, b) => a.dist - b.dist)

      for (let k = 0; k < 2; k++) {
        const p2 = positions[distances[k].index]
        linePositions.push(p1.x, p1.y, p1.z)
        linePositions.push(p2.x, p2.y, p2.z)
      }
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial)
    group.add(lines)

    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2)
      mouseY = (e.clientY - window.innerHeight / 2)
    }

    document.addEventListener('mousemove', handleMouseMove)

    const handleResize = () => {
      width = container.clientWidth
      height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    let paused = false

    ScrollTrigger.create({
      trigger: container,
      start: 'top bottom',
      end: 'bottom top',
      onEnter: () => { paused = false },
      onLeave: () => { paused = true },
      onEnterBack: () => { paused = false },
      onLeaveBack: () => { paused = true }
    })

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      
      if (paused) return

      if (!prefersReducedMotion) {
        targetX = mouseX * 0.0005
        targetY = mouseY * 0.0003

        group.rotation.y += 0.002
        group.rotation.x += 0.001
        
        group.rotation.y += (targetX - group.rotation.y) * 0.05
        group.rotation.x += (targetY - group.rotation.x) * 0.05
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('mousemove', handleMouseMove)
      
      nodeGeometry.dispose()
      nodeMaterial.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      renderer.dispose()
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === container) t.kill()
      })
    }
  }, [])

  return (
    <div 
      ref={mountRef} 
      className="absolute inset-0 z-0 pointer-events-none"
    />
  )
}

export default HeroParticles
