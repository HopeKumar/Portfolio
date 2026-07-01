"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Float, Preload } from "@react-three/drei";
import * as THREE from "three";

// Pre-load the GLTF model for smoother initialization
useGLTF.preload("/models/horizonai.glb");

function Model() {
  const { scene } = useGLTF("/models/horizonai.glb");

  // Center and adjust model scale/rotation to match a clean workstation view
  return (
    <primitive 
      object={scene} 
      scale={2.2} 
      position={[0, -0.9, 0]} 
      rotation={[0.1, -0.6, 0]} 
    />
  );
}

function FloatingLights() {
  const lightRef = useRef<THREE.PointLight>(null);

  // Animates the position of a soft point light to create slow, shifting reflections
  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    const time = clock.getElapsedTime();
    lightRef.current.position.x = Math.sin(time * 0.4) * 2;
    lightRef.current.position.y = Math.cos(time * 0.3) * 1.5 + 1;
    lightRef.current.position.z = Math.sin(time * 0.5) * 1 + 2;
  });

  return (
    <pointLight
      ref={lightRef}
      intensity={8}
      distance={8}
      color="#00f2fe"
      decay={2}
    />
  );
}

function AmbientGlow() {
  const ambientRef = useRef<THREE.AmbientLight>(null);

  // Slowly pulses the ambient intensity to simulate a breathing atmosphere
  useFrame(({ clock }) => {
    if (!ambientRef.current) return;
    const time = clock.getElapsedTime();
    ambientRef.current.intensity = 0.8 + Math.sin(time * 0.5) * 0.25;
  });

  return <ambientLight ref={ambientRef} color="#0d1117" />;
}

function FloatingParticles({ count = 25 }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Custom particle setup for floating highlights
  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // eslint-disable-next-line react-hooks/purity
      arr[i * 3] = (Math.random() - 0.5) * 6; // X
      // eslint-disable-next-line react-hooks/purity
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4; // Y
      // eslint-disable-next-line react-hooks/purity
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4; // Z
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const time = clock.getElapsedTime();
    
    // Slow drifting animation
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      // Drift upward slowly, loop back if too high
      posAttr.array[idx + 1] += 0.002 * Math.sin(time + i);
      posAttr.array[idx] += 0.0015 * Math.cos(time * 0.5 + i);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#00f2fe"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function WorkstationThreeCanvas() {
  return (
    <div className="w-full h-full min-h-[450px] lg:min-h-[550px] relative select-none">
      {/* Background radial gradient overlay to ground the canvas */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#030206] pointer-events-none z-10" />
      
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          {/* Environment provides high-quality reflections on materials */}
          <Environment files="/textures/studio_small_08_2k.hdr" />
          
          <AmbientGlow />
          
          {/* Key lighting setup */}
          <directionalLight position={[5, 8, 5]} intensity={2.5} color="#ffffff" castShadow />
          <directionalLight position={[-5, 5, -2]} intensity={1.2} color="#00f2fe" />
          
          <FloatingLights />
          
          {/* Float adds subtle floating motion to the workstation itself */}
          <Float speed={0.8} rotationIntensity={0.06} floatIntensity={0.06} floatingRange={[-0.03, 0.03]}>
            <Model />
          </Float>
          
          <FloatingParticles count={30} />
          
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
