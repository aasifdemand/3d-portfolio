import React, { Suspense, useState, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import Globe from './Globe';
import { useScroll, useVelocity } from 'framer-motion';

const Stage = () => {
  const gridRef = useRef<THREE.Mesh>(null!);
  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);

  useFrame((state, delta) => {
    // Get scroll velocity to drive motion
    const velocity = Math.abs(scrollVelocity.get()) * 15;
    
    // Constant slow movement + scroll speed
    if (gridRef.current) {
      gridRef.current.position.z += velocity + 0.05;
      // Reset grid position for seamless loop
      if (gridRef.current.position.z > 2) gridRef.current.position.z = 0;
    }
  });

  return (
    <group position={[0, -2.5, 0]}>
      {/* Moving Floor Grid */}
      <mesh ref={gridRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[100, 100, 100, 100]} />
        <meshStandardMaterial 
          color="#3b82f6" 
          wireframe 
          transparent 
          opacity={0.1} 
        />
      </mesh>
      
      {/* Polished Reflective Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.5}
          mirror={1}
        />
      </mesh>

      <Globe />
      
      <ContactShadows 
        opacity={0.6} 
        scale={20} 
        blur={2} 
        far={10} 
        resolution={256} 
        color="#000000" 
      />
    </group>
  );
};

const Scene = () => {
  return (
    <div className="fixed inset-0 z-0 bg-black">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 45 }}>
        <color attach="background" args={['#000']} />
        <fog attach="fog" args={['#000', 8, 20]} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 3, 5]} intensity={1.5} color="#ffffff" castShadow />
        <spotLight 
          position={[-10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={1} 
        />
        
        <Suspense fallback={null}>
          <Stage />
          <Environment preset="city" />
        </Suspense>
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          rotateSpeed={0.5} 
        />
      </Canvas>
    </div>
  );
};

export default Scene;
