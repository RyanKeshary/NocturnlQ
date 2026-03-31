import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const generateHazards = () => {
  return Array.from({ length: 40 }).map(() => {
    // Position them spherically outside the shield (radius > 2.5)
    const r = 3 + Math.random() * 2;
    const theta = 2 * Math.PI * Math.random();
    const phi = Math.acos(2 * Math.random() - 1);
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);
    
    return {
      pos: [x, y, z],
      rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
      scale: 0.1 + Math.random() * 0.2,
      speed: 0.2 + Math.random() * 0.8
    };
  });
};

const JunkHazards = () => {
  const groupRef = useRef();
  
  // Generate random data for floating "junk" particles
  const [hazards] = useState(() => generateHazards());


  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.rotation.z = t * 0.05;
      
      // Make individual hazards wobble slightly
      groupRef.current.children.forEach((child, i) => {
        child.rotation.x += 0.01 * hazards[i].speed;
        child.rotation.y += 0.02 * hazards[i].speed;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {hazards.map((h, i) => (
        <mesh key={i} position={h.pos} rotation={h.rot} scale={h.scale}>
          {/* Jagged rocky shapes representing junk food/cholesterol */}
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial 
            color="#dc2626" 
            roughness={0.9} 
            metalness={0.1}
            emissive="#ef4444"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

const HealthShield = () => {
  const shieldRef = useRef();

  useFrame(() => {
    if (shieldRef.current) {
      shieldRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={shieldRef}>
      <sphereGeometry args={[2.5, 64, 64]} />
      <meshPhysicalMaterial 
        color="#3b82f6" 
        transparent 
        opacity={0.1}
        roughness={0}
        metalness={0.8}
        transmission={0.9} 
        thickness={2}
      />
      {/* Energy grid wireframe on the shield */}
      <mesh>
        <icosahedronGeometry args={[2.48, 4]} />
        <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.08} />
      </mesh>
    </mesh>
  );
};

const CellularCore = () => {
  const coreRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.3;
      coreRef.current.rotation.x = t * 0.2;
      // Heartbeat pulse effect
      const pulse = 1 + Math.sin(t * 4) * 0.05 + Math.sin(t * 8) * 0.02;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.5, 8]} />
        <MeshDistortMaterial
          color="#10b981" 
          emissive="#059669"
          emissiveIntensity={2}
          distort={0.4}
          speed={3}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
    </Float>
  );
};

export default function BiologicalDefense3D() {
  return (
    <div className="relative flex flex-col items-center justify-center p-8 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-[12px] group overflow-hidden w-full max-w-[400px] aspect-square">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-linear-to-b from-blue-500/5 to-transparent opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-green-500/10 blur-[80px] rounded-full pointer-events-none" />

      {/* R3F Canvas */}
      <div className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
          <directionalLight position={[-10, -10, -10]} intensity={1} color="#10b981" />
          
          <CellularCore />
          <HealthShield />
          <JunkHazards />
          
          <Sparkles count={50} scale={4} size={2} speed={0.4} opacity={0.4} color="#60a5fa" />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            autoRotate 
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI/2 + 0.4} 
            minPolarAngle={Math.PI/2 - 0.4}
          />
        </Canvas>
      </div>

      {/* Target/Scanning Reticle Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-50 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] h-[65%] border border-blue-500/20 rounded-full border-dashed animate-[spin_20s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] border border-green-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
      </div>

      {/* Top Left Title */}
      <div className="absolute top-4 left-4 z-20 pointer-events-none">
        <div className="text-[10px] uppercase font-black text-white/40 tracking-widest flex items-center gap-2">
          <TargetIcon />
          SCAN: BIOMETRIC
        </div>
      </div>

      {/* HUD Info Box */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-3 bg-[rgba(0,0,0,0.4)] border border-[rgba(16,185,129,0.3)] rounded-[8px] px-4 py-2 backdrop-blur-xl shadow-[0_0_20px_rgba(16,185,129,0.1)]">
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-bold text-green-400/80 tracking-widest leading-none mb-0.5">Metabolism</span>
            <span className="text-[12px] uppercase font-black text-white tracking-wider leading-none">Junk Deflected</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const TargetIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="6"/>
    <circle cx="12" cy="12" r="2"/>
  </svg>
);
