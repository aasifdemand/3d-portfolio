import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll, useVelocity, useSpring, useTransform } from 'framer-motion';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const Globe = () => {
  const groupRef = useRef<THREE.Group>(null!);
  const globeRef = useRef<THREE.Mesh>(null!);
  const cloudsRef = useRef<THREE.Mesh>(null!);
  
  // High quality textures from a public repository
  const [colorMap, normalMap, specularMap, cloudsMap] = useTexture([
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png',
  ]);

  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 100, damping: 30 });
  
  const { viewport } = useThree();
  const isMobile = viewport.width < 8;
  
  // Smooth scroll tracking
  const scrollRotation = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 5]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [isMobile ? 2.5 : 3.2, isMobile ? 3.2 : 3.9]);
  const scrollX = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, isMobile ? 0 : 3.5, isMobile ? 0 : 3.5, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1]);

  useFrame((state, delta) => {
    const velocity = smoothVelocity.get();
    
    // Base constant rotation
    globeRef.current.rotation.y += delta * 0.1;
    cloudsRef.current.rotation.y += delta * 0.15; // Clouds move slightly faster
    
    // Scroll influence
    groupRef.current.rotation.y = scrollRotation.get();
    groupRef.current.position.y = scrollY.get();
    groupRef.current.position.x = scrollX.get();

    // Elastic scale on scroll speed + base scroll scale
    const velocityScale = 1 + Math.abs(velocity) * 0.8;
    const baseScale = scrollScale.get() * (isMobile ? 0.7 : 1);
    const targetScale = velocityScale * baseScale;
    
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <group ref={groupRef}>
      {/* Main Globe */}
      <mesh ref={globeRef} receiveShadow castShadow>
        <sphereGeometry args={[3.2, 64, 64]} />
        <meshPhongMaterial 
          map={colorMap}
          normalMap={normalMap}
          specularMap={specularMap}
          specular={new THREE.Color(0x333333)}
          shininess={5}
        />
      </mesh>

      {/* Cloud Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[3.22, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric Fresnel Glow */}
      <mesh>
        <sphereGeometry args={[3.3, 64, 64]} />
        <meshBasicMaterial 
          color="#93c5fd" 
          transparent 
          opacity={0.05} 
          side={THREE.BackSide} 
        />
      </mesh>

      {/* Subtle Data Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.0, 4.02, 64]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>

      <pointLight position={[5, 3, 5]} intensity={1.5} color="#ffffff" />
    </group>
  );
};

export default Globe;
