import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Sphere, MeshDistortMaterial, Environment, Float, Stars } from '@react-three/drei';
import { motion } from 'motion/react';
import { ArrowRight, Download, ChevronDown, AlertCircle } from 'lucide-react';
import * as THREE from 'three';
import { useWebGLSupport } from '@/src/lib/webgl';

function AnimatedSphere() {
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={sphereRef} args={[1, 64, 64]} scale={2.5}>
        <MeshDistortMaterial
          color="#00f0ff"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          wireframe={true}
        />
      </Sphere>
    </Float>
  );
}

function FactoryBoxes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 15 }).map((_, i) => (
        <Float key={i} speed={1} rotationIntensity={0.5} floatIntensity={1}>
          <Box
            args={[0.5, 0.5, 0.5]}
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10,
            ]}
          >
            <meshStandardMaterial color={i % 2 === 0 ? "#7000ff" : "#ff003c"} wireframe />
          </Box>
        </Float>
      ))}
    </group>
  );
}

export default function Hero() {
  const isWebGLSupported = useWebGLSupport();

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#050505] to-[#0a0a0a]">
      {/* 3D Background Fallback or Canvas */}
      <div className="absolute inset-0 z-0 opacity-60">
        {isWebGLSupported === false ? (
          <div className="absolute inset-0 flex items-center justify-center bg-[#050505]">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f0ff] rounded-full blur-[120px] animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7000ff] rounded-full blur-[120px] animate-pulse delay-1000" />
            </div>
            <div className="text-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md max-w-md mx-auto">
              <AlertCircle className="w-10 h-10 text-[#00f0ff] mx-auto mb-4" />
              <p className="text-gray-300 text-sm font-mono">
                WebGL is disabled or not supported in your browser. 
                Experience optimized for standard rendering.
              </p>
            </div>
          </div>
        ) : isWebGLSupported === true ? (
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7000ff" />
            <Suspense fallback={null}>
              <AnimatedSphere />
              <FactoryBoxes />
              <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
              <Environment preset="city" />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        ) : (
          /* Loading state while checking support */
          <div className="absolute inset-0 bg-[#050505]" />
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
          <span className="text-sm font-mono text-gray-300">11+ Years | PPC | SAP | AI Automation</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl"
        >
          Driving Smart Manufacturing with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#7000ff] neon-text">AI & Data</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10"
        >
          I engineer intelligent production schedules, optimize supply chains, and build digital twins to solve complex manufacturing bottlenecks.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-lg bg-gradient-to-r from-[#00f0ff] to-[#7000ff] text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)]"
          >
            View Projects
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#resume"
            className="px-8 py-4 rounded-lg bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-[#00f0ff]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
