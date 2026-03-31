import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../utils/motion';

/**
 * Helper to convert lat/lng to Cartesian coordinates on a sphere
 * @param lat - Latitude
 * @param lng - Longitude
 * @param rad - Radius
 */
const getCartesian = (lat: number, lng: number, rad: number) => {
  const latRad = lat * (Math.PI / 180);
  const lngRad = -lng * (Math.PI / 180);
  return new THREE.Vector3(
    rad * Math.cos(latRad) * Math.cos(lngRad),
    rad * Math.sin(latRad),
    rad * Math.cos(latRad) * Math.sin(lngRad)
  );
};

/**
 * Create a soft circle texture for particles
 */
const createCircleTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
  }
  return new THREE.CanvasTexture(canvas);
};

const NcdGlobe = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;

    const getWidth = () => {
      const parent = mountRef.current;
      if (!parent) return 600;
      return Math.min(parent.clientWidth, 600);
    };

    let width = getWidth();
    let height = width;
    let animationId: number;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    
    const circleTexture = createCircleTexture();

    // 1. Core Energy Glow (Inner core volume)
    const innerGlowGeo = new THREE.SphereGeometry(1.65, 32, 32);
    const innerGlowMat = new THREE.MeshBasicMaterial({ 
      color: 0xea580c, 
      transparent: true, 
      opacity: 0.15,
      blending: THREE.AdditiveBlending 
    });
    const innerGlowMsg = new THREE.Mesh(innerGlowGeo, innerGlowMat);
    globeGroup.add(innerGlowMsg);

    // 2. High-Tech Dot Matrix Sphere (Fibonacci distribution)
    const particleCount = 2800;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const rad = 1.75;
    const phi = Math.PI * (3 - Math.sqrt(5));
    
    const colorPrimary = new THREE.Color(0xea580c);
    const colorAccent = new THREE.Color(0xfde047);

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      particlePositions[i * 3] = Math.cos(theta) * radiusAtY * rad;
      particlePositions[i * 3 + 1] = y * rad;
      particlePositions[i * 3 + 2] = Math.sin(theta) * radiusAtY * rad;

      // Mix colors based on Y to give top/bottom contrast
      const tempColor = colorPrimary.clone().lerp(colorAccent, (y + 1) / 2 * 0.3);
      particleColors[i * 3] = tempColor.r;
      particleColors[i * 3 + 1] = tempColor.g;
      particleColors[i * 3 + 2] = tempColor.b;
    }
    
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    
    const particleMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      map: circleTexture,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particleSphere = new THREE.Points(particleGeo, particleMat);
    globeGroup.add(particleSphere);

    // 3. Orbital Wireframe (Subtle grid)
    const outerGeo = new THREE.SphereGeometry(1.82, 32, 32);
    const outerMat = new THREE.MeshBasicMaterial({ 
      color: 0xc2410c, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    globeGroup.add(outerMesh);

    // 4. Data Rings
    const ringGeo1 = new THREE.RingGeometry(2.0, 2.01, 64);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0xea580c, transparent: true, opacity: 0.3, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2;
    globeGroup.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(2.2, 2.21, 64);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x4f46e5, transparent: true, opacity: 0.2, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 2.2;
    globeGroup.add(ring2);

    // 5. Active Node Cities & Radar Pulses
    const cities = [
      { name: 'Mumbai', lat: 18.97, lng: 72.82 },
      { name: 'Delhi', lat: 28.61, lng: 77.21 },
      { name: 'Bengaluru', lat: 12.97, lng: 77.59 },
      { name: 'Chennai', lat: 13.08, lng: 80.27 },
      { name: 'Hyderabad', lat: 17.38, lng: 78.48 }
    ];

    const cityPoints: THREE.Vector3[] = [];
    cities.forEach((city, i) => {
      const pos = getCartesian(city.lat, city.lng, 1.76);
      cityPoints.push(pos);

      // Bright Node
      const pinGeo = new THREE.SphereGeometry(0.04, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.copy(pos);
      globeGroup.add(pinMesh);

      // Radar Pulse Overlay
      if (!prefersReducedMotion) {
        const pulseGroup = new THREE.Group();
        pulseGroup.position.copy(pos);
        pulseGroup.lookAt(new THREE.Vector3(0, 0, 0));
        
        const pulseGeo = new THREE.RingGeometry(0.04, 0.08, 32);
        const pulseMat = new THREE.MeshBasicMaterial({ 
          color: 0xffffff, 
          transparent: true, 
          opacity: 1,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
        pulseGroup.add(pulseMesh);

        gsap.to(pulseMesh.scale, {
          x: 6, y: 6, z: 6,
          duration: 2.5,
          repeat: -1,
          ease: 'power2.out',
          delay: i * 0.3
        });
        gsap.to(pulseMesh.material, {
          opacity: 0,
          duration: 2.5,
          repeat: -1,
          ease: 'power2.out',
          delay: i * 0.3
        });

        globeGroup.add(pulseGroup);
        
        // Vertical location beam (projects outwards)
        const beamGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.4, 8);
        const beamMat = new THREE.MeshBasicMaterial({ 
          color: 0xfde047, 
          transparent: true, 
          opacity: 0.6,
          blending: THREE.AdditiveBlending 
        });
        const beamMesh = new THREE.Mesh(beamGeo, beamMat);
        beamMesh.position.copy(pos);
        // Align beam rotation to surface normal
        const normal = pos.clone().normalize();
        const yAxis = new THREE.Vector3(0, 1, 0);
        const quaternion = new THREE.Quaternion().setFromUnitVectors(yAxis, normal);
        beamMesh.setRotationFromQuaternion(quaternion);
        // shift half its height so it starts at the pin
        beamMesh.position.add(normal.multiplyScalar(0.2));
        globeGroup.add(beamMesh);
      }
    });

    // 6. Beziér Arcs (High-Traffic Data Routes with Tails)
    if (!prefersReducedMotion) {
      const connections = [
        [0, 1], // Mumbai -> Delhi
        [0, 2], // Mumbai -> Bengaluru
        [2, 3], // Bengaluru -> Chennai
        [2, 4], // Bengaluru -> Hyderabad
        [1, 4], // Delhi -> Hyderabad
      ];
      
      connections.forEach(([fromIdx, toIdx], idx) => {
        const from = cityPoints[fromIdx];
        const to = cityPoints[toIdx];
        
        const distance = from.distanceTo(to);
        const mid = from.clone().lerp(to, 0.5);
        mid.normalize().multiplyScalar(1.76 + distance * 0.5); 

        const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
        const pnts = curve.getPoints(40);
        
        const lineGeo = new THREE.BufferGeometry().setFromPoints(pnts);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0xffffff, 
          transparent: true,
          opacity: 0.15,
          blending: THREE.AdditiveBlending
        });
        const lineMesh = new THREE.Line(lineGeo, lineMat);
        globeGroup.add(lineMesh);
        
        // Bright tracking data packets
        const packetGeo = new THREE.SphereGeometry(0.025, 8, 8);
        const packetMat = new THREE.MeshBasicMaterial({ color: 0xffeab0 });
        const packet = new THREE.Mesh(packetGeo, packetMat);
        globeGroup.add(packet);

        // Add a long trail tail to the packet
        const trailVertices: THREE.Vector3[] = [];
        for(let j=0; j<10; j++) trailVertices.push(new THREE.Vector3());
        const trailGeo = new THREE.BufferGeometry().setFromPoints(trailVertices);
        const trailMat = new THREE.LineBasicMaterial({
          color: 0xea580c,
          transparent: true,
          opacity: 0.8,
          blending: THREE.AdditiveBlending
        });
        const trail = new THREE.Line(trailGeo, trailMat);
        globeGroup.add(trail);

        let progress = { value: 0 };
        gsap.to(progress, {
          value: 1,
          duration: 1.8 + Math.random(),
          repeat: -1,
          ease: 'power2.inOut',
          delay: idx * 0.6,
          onUpdate: () => {
             const pt = curve.getPoint(progress.value);
             packet.position.copy(pt);
             
             // Update trail points
             const positions = trailGeo.attributes.position.array as Float32Array;
             for (let i = 9; i > 0; i--) {
                positions[i*3] = positions[(i-1)*3];
                positions[i*3+1] = positions[(i-1)*3+1];
                positions[i*3+2] = positions[(i-1)*3+2];
             }
             if (progress.value > 0) {
                 positions[0] = pt.x;
                 positions[1] = pt.y;
                 positions[2] = pt.z;
             }
             trailGeo.attributes.position.needsUpdate = true;
          }
        });
      });
    }

    // Default Pre-animation Orientation
    globeGroup.rotation.y = -2.0;
    globeGroup.rotation.x = 0.3;

    let paused = false;
    let autoRotate = false;
    
    // Mouse Parallax logic
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / width) * 2 - 1;
      const mouseY = -((e.clientY - rect.top) / height) * 2 + 1;
      targetX = mouseX * 0.2;
      targetY = mouseY * 0.2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Scroll trigger entrance animation
    ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      onEnter: () => {
        if (prefersReducedMotion) return;
        gsap.to(globeGroup.rotation, { 
          y: -1.25, 
          duration: 3, 
          ease: 'power3.out',
          onComplete: () => { autoRotate = true; }
        });
        // Bring rings online
        gsap.fromTo(ring1.scale, { x: 0, y: 0, z: 0}, { x: 1, y: 1, z: 1, duration: 2, ease: "back.out(1.5)" });
        gsap.fromTo(ring2.scale, { x: 0, y: 0, z: 0}, { x: 1, y: 1, z: 1, duration: 2.5, ease: "back.out(1.2)", delay: 0.2 });
      }
    });

    const io = new IntersectionObserver((entries) => {
      paused = !entries[0].isIntersecting;
    });
    io.observe(container);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      if (paused) return;

      if (autoRotate && !prefersReducedMotion) {
        globeGroup.rotation.y -= 0.001;
      }
      
      // Smooth parallax damping
      globeGroup.position.x += (targetX - globeGroup.position.x) * 0.05;
      globeGroup.position.y += (targetY - globeGroup.position.y) * 0.05;

      if (!prefersReducedMotion) {
         outerMesh.rotation.y += 0.0008;
         outerMesh.rotation.x += 0.0004;
         particleSphere.rotation.y -= 0.0003;
         ring1.rotation.z += 0.002;
         ring2.rotation.z -= 0.001;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const newWidth = getWidth();
      if (Math.abs(newWidth - width) > 10) {
        width = newWidth;
        height = newWidth;
        renderer.setSize(width, height);
        camera.updateProjectionMatrix();
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      io.disconnect();
      
      innerGlowGeo.dispose();
      innerGlowMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      circleTexture.dispose();
      renderer.dispose();
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === container) t.kill();
      });
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="relative w-full h-full flex justify-center items-center drop-shadow-[0_0_50px_rgba(234,88,12,0.4)]"
      style={{ minHeight: window.innerWidth < 768 ? 320 : 600 }}
    />
  );
};

export default NcdGlobe;
