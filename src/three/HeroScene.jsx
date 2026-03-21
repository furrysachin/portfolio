import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

const FloatingObject = () => {
    const meshRef = useRef();
    
    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.x = t * 0.2;
        meshRef.current.rotation.y = t * 0.3;
        meshRef.current.position.y = Math.sin(t) * 0.2;
    });

    return (
        <mesh ref={meshRef}>
            <torusKnotGeometry args={[1, 0.3, 200, 32]} />
            <MeshDistortMaterial
                color="#3b82f6"
                speed={2}
                distort={0.4}
                radius={1}
            />
        </mesh>
    );
};

const HeroScene = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
            <FloatingObject />
        </Float>
        
        <ContactShadows
            position={[0, -2.5, 0]}
            opacity={0.4}
            scale={20}
            blur={2}
            far={4.5}
        />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default HeroScene;
