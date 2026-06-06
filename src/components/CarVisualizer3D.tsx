"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Sparkles, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Play, Sparkle, RefreshCw } from "lucide-react";

// Types
interface CarProps {
  color: string;
  isDirty: boolean;
  shineProgress: number;
}

// 3D Stylized Car Model Component
function CarModel({ color, isDirty, shineProgress }: CarProps) {
  const carRef = useRef<THREE.Group>(null);
  const bodyPaintMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const spotlightRef = useRef<THREE.SpotLight>(null);

  // Auto rotate slowly
  useFrame((state) => {
    if (carRef.current) {
      carRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
    
    // Animate shine spotlight sweep across the car
    if (spotlightRef.current) {
      if (shineProgress > 0 && shineProgress < 1) {
        // Sweep light from -6 to 6
        spotlightRef.current.position.x = -6 + shineProgress * 12;
        spotlightRef.current.intensity = Math.sin(shineProgress * Math.PI) * 12;
      } else {
        spotlightRef.current.intensity = 0;
      }
    }
  });

  // Calculate material properties based on dirtiness
  const paintColor = isDirty ? "#5a5045" : color;
  const roughness = isDirty ? 0.95 : 0.08;
  const metalness = isDirty ? 0.05 : 0.95;
  const clearcoat = isDirty ? 0.0 : 1.0;

  return (
    <group ref={carRef}>
      {/* 3D Model Group */}
      <group position={[0, 0.4, 0]}>
        {/* Chassis / Lower Body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.5, 1.4]} />
          <meshPhysicalMaterial
            ref={bodyPaintMaterialRef}
            color={paintColor}
            roughness={roughness}
            metalness={metalness}
            clearcoat={clearcoat}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Cabin / Windshield Upper Body */}
        <mesh position={[-0.2, 0.45, 0]} castShadow>
          <boxGeometry args={[1.6, 0.5, 1.25]} />
          <meshPhysicalMaterial
            color={paintColor}
            roughness={roughness}
            metalness={metalness}
            clearcoat={clearcoat}
          />
        </mesh>

        {/* Windshield (Tinted glass) */}
        <mesh position={[0.62, 0.45, 0]} rotation={[0, 0, -0.6]} castShadow>
          <planeGeometry args={[0.7, 1.22]} />
          <meshStandardMaterial
            color="#050a15"
            roughness={0.05}
            metalness={0.9}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Side Windows */}
        <mesh position={[-0.2, 0.45, 0.63]} castShadow>
          <planeGeometry args={[1.2, 0.4]} />
          <meshStandardMaterial
            color="#050a15"
            roughness={0.05}
            metalness={0.9}
            transparent
            opacity={0.85}
          />
        </mesh>
        <mesh position={[-0.2, 0.45, -0.63]} rotation={[0, Math.PI, 0]} castShadow>
          <planeGeometry args={[1.2, 0.4]} />
          <meshStandardMaterial
            color="#050a15"
            roughness={0.05}
            metalness={0.9}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Headlights (Glowing) */}
        <mesh position={[1.61, 0.1, 0.45]}>
          <boxGeometry args={[0.05, 0.12, 0.25]} />
          <meshStandardMaterial
            color={isDirty ? "#ffea9f" : "#ffffff"}
            emissive={isDirty ? "#d4af37" : "#00f0ff"}
            emissiveIntensity={isDirty ? 1.5 : 4}
          />
        </mesh>
        <mesh position={[1.61, 0.1, -0.45]}>
          <boxGeometry args={[0.05, 0.12, 0.25]} />
          <meshStandardMaterial
            color={isDirty ? "#ffea9f" : "#ffffff"}
            emissive={isDirty ? "#d4af37" : "#00f0ff"}
            emissiveIntensity={isDirty ? 1.5 : 4}
          />
        </mesh>

        {/* Taillights (Red neon strip) */}
        <mesh position={[-1.61, 0.1, 0]}>
          <boxGeometry args={[0.05, 0.08, 1.1]} />
          <meshStandardMaterial
            color="#ff0033"
            emissive="#ff0000"
            emissiveIntensity={3}
          />
        </mesh>

        {/* Wheels & Tires */}
        {/* Front Left */}
        <group position={[0.9, -0.25, 0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.26, 24]} />
            <meshStandardMaterial color="#111111" roughness={0.85} />
          </mesh>
          {/* Wheel Cap / Rim */}
          <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.02, 16]} />
            <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>

        {/* Front Right */}
        <group position={[0.9, -0.25, -0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.26, 24]} />
            <meshStandardMaterial color="#111111" roughness={0.85} />
          </mesh>
          <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.02, 16]} />
            <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>

        {/* Rear Left */}
        <group position={[-1.0, -0.25, 0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.26, 24]} />
            <meshStandardMaterial color="#111111" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.02, 16]} />
            <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>

        {/* Rear Right */}
        <group position={[-1.0, -0.25, -0.725]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.26, 24]} />
            <meshStandardMaterial color="#111111" roughness={0.85} />
          </mesh>
          <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.02, 16]} />
            <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      </group>

      {/* Sweep spotlight used for the shine effect */}
      <spotLight
        ref={spotlightRef}
        color="#00f6ff"
        angle={0.6}
        penumbra={0.5}
        position={[-6, 3, 0]}
        target-position={[0, 0.3, 0]}
        intensity={0}
      />
    </group>
  );
}

export default function CarVisualizer3D() {
  const [activeColor, setActiveColor] = useState("#2563EB"); // Electric Blue
  const [isDirty, setIsDirty] = useState(false);
  const [shineProgress, setShineProgress] = useState(0);
  const [isClient, setIsClient] = useState(false);

  const colors = [
    { name: "Electric Blue", value: "#2563EB" },
    { name: "Cyan Spark", value: "#3B82F6" },
    { name: "Luxury Obsidian", value: "#09090b" },
    { name: "Chrome Platinum", value: "#d4d4d8" },
    { name: "Deep Amethyst", value: "#6366f1" },
  ];

  useEffect(() => {
    setIsClient(true);
  }, []);

  const triggerShine = () => {
    if (isDirty) {
      // Clean first
      setIsDirty(false);
    }
    // Animate shine progress
    let start: number | null = null;
    const duration = 1200; // 1.2 seconds

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const percentage = Math.min(progress / duration, 1);
      
      setShineProgress(percentage);

      if (percentage < 1) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => setShineProgress(0), 100);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <div className="w-full flex flex-col gap-6 lg:h-[500px]">
      {/* 3D Render Window */}
      <div className="relative w-full h-[320px] lg:h-[420px] rounded-3xl border border-white/5 bg-gradient-to-b from-dark-surface/40 to-midnight/90 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_10px_30px_rgba(0,0,0,0.5)]">
        {/* Ambient lighting glows */}
        <div className="absolute -top-40 left-1/4 h-[300px] w-[300px] rounded-full bg-electric/10 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 right-1/4 h-[300px] w-[300px] rounded-full bg-neon-cyan/5 blur-[100px] pointer-events-none" />

        {isClient ? (
          <Canvas shadows dpr={[1, 2]}>
            <PerspectiveCamera makeDefault position={[3.6, 1.8, 3.6]} fov={40} />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 2 - 0.05}
              autoRotate={shineProgress === 0}
              autoRotateSpeed={0.5}
            />

            {/* Ambient lighting */}
            <ambientLight intensity={isDirty ? 0.35 : 0.75} />
            
            {/* Top Key Light */}
            <directionalLight
              position={[2, 6, 2]}
              intensity={isDirty ? 0.6 : 1.8}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />

            {/* Neon Accent Lights */}
            <pointLight position={[3, 1, 3]} intensity={0.5} color="#2563EB" />
            <pointLight position={[-3, 1, -3]} intensity={0.4} color="#3B82F6" />

            {/* Car Model */}
            <CarModel color={activeColor} isDirty={isDirty} shineProgress={shineProgress} />

            {/* Floor Contact Shadows */}
            <ContactShadows
              position={[0, -0.25, 0]}
              opacity={0.65}
              scale={6}
              blur={1.8}
              far={1.5}
            />

            {/* Shine Sparkle Emitter */}
            {shineProgress > 0 && (
              <Sparkles
                count={30}
                scale={3}
                size={isDirty ? 1.5 : 4}
                speed={2}
                noise={1}
                color={activeColor}
              />
            )}
          </Canvas>
        ) : (
          /* Static Skeleton Loader fallback */
          <div className="flex h-full w-full items-center justify-center bg-dark-surface/40">
            <RefreshCw className="h-10 w-10 text-electric animate-spin opacity-30" />
          </div>
        )}

        {/* Floating Rotation instruction badge */}
        <div className="absolute top-4 left-4 rounded-lg bg-black/60 border border-white/5 px-2.5 py-1 text-[11px] font-medium tracking-wide text-zinc-400 backdrop-blur-md select-none">
          Drag to Rotate 3D Car
        </div>

        {/* Clean status overlay indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-lg bg-black/60 border border-white/5 px-3 py-1.5 text-xs font-semibold backdrop-blur-md select-none">
          <div className={`h-2.5 w-2.5 rounded-full ${isDirty ? "bg-amber-600 animate-pulse" : "bg-emerald-500 shadow-[0_0_8px_#10b981]"}`} />
          <span className={isDirty ? "text-amber-500" : "text-emerald-400"}>
            {isDirty ? "State: Dusty" : "State: Spotless"}
          </span>
        </div>
      </div>

      {/* Simulator Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
        {/* Left: Color Picker */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">Body Paint Customizer</span>
          <div className="flex items-center gap-2.5">
            {colors.map((color) => (
              <button
                key={color.value}
                onClick={() => {
                  setActiveColor(color.value);
                  setIsDirty(false); // Make it clean when customizer changes color
                }}
                style={{ backgroundColor: color.value }}
                className={`h-7 w-7 rounded-full transition-all duration-300 relative ${
                  activeColor === color.value && !isDirty
                    ? "ring-2 ring-white scale-110 shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                    : "hover:scale-105"
                }`}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {/* Right: Simulator Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsDirty(!isDirty)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] px-5 py-2.5 text-sm font-semibold transition-all duration-200"
          >
            <RefreshCw className={`h-4 w-4 ${isDirty ? "text-amber-500" : "text-zinc-400"}`} />
            <span>{isDirty ? "Restore Clean" : "Apply Dirt"}</span>
          </button>
          
          <button
            onClick={triggerShine}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 rounded-xl bg-electric hover:bg-electric/90 text-white px-5 py-2.5 text-sm font-semibold shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all duration-200 active:scale-95"
          >
            <Sparkle className="h-4 w-4 text-neon-cyan animate-pulse" />
            <span>Wash & Shine</span>
          </button>
        </div>
      </div>
    </div>
  );
}
