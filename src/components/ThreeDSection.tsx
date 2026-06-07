import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, PresentationControls, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

function GlassesModel() {
  const group = useRef<THREE.Group>(null);
  
  // Custom rotation in animation frame to give it life
  useFrame((state) => {
    if (group.current) {
      const t = state.clock.getElapsedTime();
      group.current.rotation.y = Math.sin(t / 4) / 4;
      group.current.rotation.z = Math.sin(t / 4) / 4;
      group.current.position.y = Math.sin(t / 1.5) / 10;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Simplified conceptual Glasses model using primitives since we don't have a GLTF */}
        {/* Frame / Bridge */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.6, 0.1, 0.1]} />
          <meshStandardMaterial color="#1D1D1F" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Left Lens Frame */}
        <mesh position={[-0.45, -0.2, 0.05]} rotation={[0, 0.1, 0]}>
          <torusGeometry args={[0.3, 0.05, 16, 64]} />
          <meshStandardMaterial color="#A5A5A9" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Left Lens */}
        <mesh position={[-0.45, -0.2, 0.05]} rotation={[0, 0.1, 0]}>
          <boxGeometry args={[0.55, 0.55, 0.01]} />
          <meshPhysicalMaterial 
            color="#222" 
            transparent opacity={0.6} 
            transmission={0.9} 
            thickness={1} 
            roughness={0.1} 
            ior={1.5}
          />
        </mesh>

        {/* Right Lens Frame */}
        <mesh position={[0.45, -0.2, 0.05]} rotation={[0, -0.1, 0]}>
          <torusGeometry args={[0.3, 0.05, 16, 64]} />
          <meshStandardMaterial color="#A5A5A9" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Right Lens */}
        <mesh position={[0.45, -0.2, 0.05]} rotation={[0, -0.1, 0]}>
          <boxGeometry args={[0.55, 0.55, 0.01]} />
          <meshPhysicalMaterial 
            color="#222" 
            transparent opacity={0.6} 
            transmission={0.9} 
            thickness={1} 
            roughness={0.1} 
            ior={1.5}
          />
        </mesh>

        {/* Left Temple */}
        <mesh position={[-0.75, 0, -0.5]} rotation={[0, -0.1, 0]}>
          <boxGeometry args={[0.05, 0.1, 1]} />
          <meshStandardMaterial color="#1D1D1F" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Right Temple */}
        <mesh position={[0.75, 0, -0.5]} rotation={[0, 0.1, 0]}>
          <boxGeometry args={[0.05, 0.1, 1]} />
          <meshStandardMaterial color="#1D1D1F" metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

export function ThreeDSection() {
  return (
    <section className="bg-[#1D1D1F] py-32 px-4 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-white z-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            每一处细节，<br/>都深思熟虑。
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-md">
            定制设计的钛金属骨架配合轻量化高分子材料，实现了惊人的配重平衡。即使全天候佩戴，依然舒适如风。
          </p>
          <a href="#" className="text-blue-500 hover:text-blue-400 font-medium text-lg flex items-center group">
            查看设计故事 
            <span className="ml-2 group-hover:translate-x-1 transition-transform">&gt;</span>
          </a>
        </div>
        
        <div className="flex-1 h-[600px] w-full cursor-grab active:cursor-grabbing">
          <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <PresentationControls
              global
              rotation={[0.13, 0.1, 0]}
              polar={[-0.4, 0.2]}
              azimuth={[-1, 0.75]}
              config={{ mass: 2, tension: 400 }}
              snap={{ mass: 4, tension: 400 }}
            >
              <GlassesModel />
            </PresentationControls>
            <ContactShadows position={[0, -1.4, 0]} opacity={0.7} scale={10} blur={2.5} far={4} />
            <Environment preset="city" />
          </Canvas>
          <p className="text-gray-500 text-sm text-center -mt-8 pointer-events-none">拖动以360°全方位查看</p>
        </div>
      </div>
    </section>
  );
}
