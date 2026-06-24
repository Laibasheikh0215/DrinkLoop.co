import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Box, Sphere, Torus } from '@react-three/drei';
import { motion } from 'framer-motion';

const CoffeeBean = ({ position, color, scale = 1 }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.z += 0.005;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} position={position} scale={scale * 0.3}>
        <meshStandardMaterial 
          color={color} 
          roughness={0.7} 
          metalness={0.1}
          emissive={color}
          emissiveIntensity={0.1}
        />
      </Sphere>
    </Float>
  );
};

const CoffeeCup = () => {
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
      <group position={[0, -0.5, 0]}>
        {/* Cup body */}
        <Box args={[0.8, 0.6, 0.8]} position={[0, 0.3, 0]}>
          <meshStandardMaterial color="#8B7355" roughness={0.4} metalness={0.1} />
        </Box>
        {/* Cup handle */}
        <Torus args={[0.4, 0.08, 8, 16]} position={[0.5, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#8B7355" roughness={0.4} metalness={0.1} />
        </Torus>
        {/* Coffee top */}
        <Sphere args={[0.35, 16, 16]} position={[0, 0.6, 0]} scale={[1, 0.15, 1]}>
          <meshStandardMaterial color="#3C1A0A" roughness={0.9} />
        </Sphere>
        {/* Steam */}
        {[...Array(3)].map((_, i) => (
          <Float key={i} speed={1.5 + i * 0.5} floatIntensity={0.5 + i * 0.2}>
            <Sphere 
              args={[0.05, 8, 8]} 
              position={[-0.1 + i * 0.1, 0.8 + i * 0.1, 0]}
              scale={[1, 1.5 + i * 0.5, 1]}
            >
              <meshStandardMaterial 
                color="#FFFFFF" 
                transparent 
                opacity={0.3 - i * 0.07}
                roughness={0.1}
              />
            </Sphere>
          </Float>
        ))}
      </group>
    </Float>
  );
};

const Scene = () => {
  return (
    <div className="w-full h-[500px] md:h-[600px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        className="rounded-2xl"
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <spotLight position={[0, 5, 5]} angle={0.3} intensity={0.5} />
        
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        
        <CoffeeCup />
        
        <CoffeeBean position={[-1.5, 0.5, 1]} color="#5C3317" />
        <CoffeeBean position={[1.2, -0.3, 1.5]} color="#6B3A2A" />
        <CoffeeBean position={[-1.8, -0.5, -1]} color="#4A2511" />
        <CoffeeBean position={[1.8, 0.8, -1.2]} color="#5C3317" />
        
        {/* Decorative torus rings */}
        <Float speed={0.5} rotationIntensity={1} floatIntensity={0.3}>
          <Torus args={[1.5, 0.02, 8, 32]} position={[0, 0, 0]} rotation={[Math.PI / 3, 0, 0]}>
            <meshStandardMaterial color="#D4A849" emissive="#D4A849" emissiveIntensity={0.2} />
          </Torus>
        </Float>
        
        <Float speed={0.7} rotationIntensity={1.2} floatIntensity={0.4}>
          <Torus args={[1.8, 0.02, 8, 32]} position={[0, 0.5, 0]} rotation={[0, Math.PI / 4, Math.PI / 3]}>
            <meshStandardMaterial color="#D4A849" emissive="#D4A849" emissiveIntensity={0.1} />
          </Torus>
        </Float>
      </Canvas>
    </div>
  );
};

export default Scene;