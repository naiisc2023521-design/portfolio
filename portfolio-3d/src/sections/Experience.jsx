import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';

const InteractiveCube = () => {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh
      ref={meshRef}
      scale={active ? 1.5 : 1}
      onClick={(e) => setActive(!active)}
      onPointerOver={(e) => setHover(true)}
      onPointerOut={(e) => setHover(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={hovered ? '#00f3ff' : '#bc13fe'} />
    </mesh>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative bg-dark-800 h-screen flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            3D <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full mb-4"></div>
          <p className="text-gray-400">Interact with the scene (Click or drag)</p>
        </div>
      </div>

      <div className="flex-grow w-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-transparent z-10 h-24"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent z-10 h-24 bottom-0 top-auto"></div>

        <Canvas camera={{ position: [0, 0, 5] }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00f3ff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00a0" />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <InteractiveCube />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

export default Experience;
