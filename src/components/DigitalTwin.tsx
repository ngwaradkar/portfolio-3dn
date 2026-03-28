import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Box, Cylinder, Text, Html, Environment } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, TriangleAlert, CircleCheck, Package, Settings, Truck, AlertCircle } from 'lucide-react';
import { useWebGLSupport } from '@/src/lib/webgl';

const factorySections = [
  {
    id: 'production',
    name: 'Production Line',
    icon: Settings,
    color: '#00f0ff',
    position: [-3, 0, 0],
    data: {
      status: 'Running',
      efficiency: '92%',
      bottleneck: 'Machine B (85% utilization)',
      output: '1,240 units/hr'
    }
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    icon: Package,
    color: '#7000ff',
    position: [3, 0, -2],
    data: {
      status: 'Optimal',
      capacity: '78%',
      criticalShortage: 'Raw Material X',
      inventoryValue: '$2.4M'
    }
  },
  {
    id: 'dispatch',
    name: 'Dispatch',
    icon: Truck,
    color: '#ff003c',
    position: [3, 0, 3],
    data: {
      status: 'Delayed',
      pendingOrders: '45',
      avgLeadTime: '2.4 days',
      onTimeDelivery: '88%'
    }
  },
  {
    id: 'planning',
    name: 'Planning Room',
    icon: Activity,
    color: '#00ff88',
    position: [0, 2, 0],
    data: {
      status: 'Active',
      activePlans: '12',
      aiConfidence: '96%',
      nextRun: '14:00 hrs'
    }
  }
];

function FactoryModel({ activeSection, setActiveSection }: { activeSection: string | null, setActiveSection: (id: string | null) => void }) {
  return (
    <group>
      {/* Base Platform */}
      <Box args={[12, 0.5, 10]} position={[0, -0.5, 0]}>
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} metalness={0.2} />
      </Box>

      {factorySections.map((section) => {
        const isActive = activeSection === section.id;
        const scale = isActive ? 1.2 : 1;
        
        return (
          <group 
            key={section.id} 
            position={section.position as [number, number, number]}
            onClick={(e) => {
              e.stopPropagation();
              setActiveSection(isActive ? null : section.id);
            }}
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'auto'}
          >
            {/* Section Building */}
            <Box args={[2, 2, 2]} scale={scale} position={[0, 1, 0]}>
              <meshStandardMaterial 
                color={isActive ? section.color : '#333'} 
                emissive={isActive ? section.color : '#000'}
                emissiveIntensity={isActive ? 0.5 : 0}
                transparent
                opacity={isActive ? 0.9 : 0.6}
                wireframe={!isActive}
              />
            </Box>
            
            {/* Label */}
            <Text
              position={[0, 3, 0]}
              fontSize={0.4}
              color={isActive ? '#fff' : '#888'}
              anchorX="center"
              anchorY="middle"
            >
              {section.name}
            </Text>

            {/* Interactive Marker */}
            {isActive && (
              <Html position={[0, 4, 0]} center>
                <div className="w-4 h-4 rounded-full bg-white animate-ping" style={{ backgroundColor: section.color }} />
              </Html>
            )}
          </group>
        );
      })}

      {/* Connecting Paths */}
      <Box args={[6, 0.1, 1]} position={[0, -0.2, -1]}>
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.5} />
      </Box>
      <Box args={[1, 0.1, 5]} position={[2, -0.2, 0.5]}>
        <meshStandardMaterial color="#7000ff" emissive="#7000ff" emissiveIntensity={0.5} />
      </Box>
    </group>
  );
}

export default function DigitalTwin() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const isWebGLSupported = useWebGLSupport();

  const activeData = factorySections.find(s => s.id === activeSection);

  return (
    <section id="digital-twin" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Factory Digital Twin</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00f0ff] to-[#7000ff] rounded-full mx-auto" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Interactive 3D visualization of a manufacturing plant. Click on different sections to view real-time simulated data and bottleneck analysis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
          {/* 3D Canvas or Fallback */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden neon-border bg-[#050505] relative">
            <div className="absolute top-4 left-4 z-10 glass-panel px-4 py-2 rounded-full flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-mono text-gray-300">LIVE SIMULATION</span>
            </div>
            
            {isWebGLSupported === false ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050505] p-8 text-center">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#00f0ff]/20 to-[#7000ff]/20" />
                </div>
                <AlertCircle className="w-12 h-12 text-[#00f0ff] mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">3D View Unavailable</h4>
                <p className="text-gray-400 text-sm max-w-xs font-mono">
                  WebGL is required for the interactive 3D factory model. 
                  Please check your browser settings or hardware acceleration.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-sm">
                  {factorySections.map(s => (
                    <button 
                      key={s.id}
                      onClick={() => setActiveSection(s.id)}
                      className={`p-3 rounded-xl border text-xs font-mono transition-all ${activeSection === s.id ? 'bg-white/10 border-[#00f0ff] text-white' : 'bg-white/5 border-white/10 text-gray-500'}`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : isWebGLSupported === true ? (
              <>
                <Canvas camera={{ position: [0, 8, 12], fov: 50 }}>
                  <ambientLight intensity={0.5} />
                  <directionalLight position={[10, 10, 5]} intensity={1} />
                  <pointLight position={[-10, 10, -10]} intensity={0.5} color="#00f0ff" />
                  <Suspense fallback={null}>
                    <FactoryModel activeSection={activeSection} setActiveSection={setActiveSection} />
                    <Environment preset="city" />
                  </Suspense>
                  <OrbitControls enableZoom={true} maxPolarAngle={Math.PI / 2 - 0.1} />
                </Canvas>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono text-gray-500 bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
                  Drag to rotate • Scroll to zoom • Click sections
                </div>
              </>
            ) : (
              <div className="absolute inset-0 bg-[#050505]" />
            )}
          </div>

          {/* Data Panel */}
          <div className="glass-panel rounded-3xl p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00f0ff]/10 to-[#7000ff]/10 blur-2xl rounded-full" />
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#00f0ff]" />
              Section Analytics
            </h3>

            <AnimatePresence mode="wait">
              {activeData ? (
                <motion.div
                  key={activeData.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    duration: 0.4 
                  }}
                  className="flex-1 flex flex-col"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center`} style={{ backgroundColor: `${activeData.color}20` }}>
                      <activeData.icon className="w-6 h-6" style={{ color: activeData.color }} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{activeData.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${activeData.data.status === 'Delayed' ? 'bg-red-500' : 'bg-green-500'}`} />
                        <span className="text-sm font-mono text-gray-400">{activeData.data.status}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {Object.entries(activeData.data).filter(([key]) => key !== 'status').map(([key, value], idx) => (
                      <motion.div 
                        key={key} 
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        className="bg-white/5 rounded-xl p-4 border border-white/10 cursor-default shadow-lg hover:shadow-[#00f0ff]/5"
                      >
                        <div className="text-xs font-mono text-gray-500 uppercase mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                        <div className="text-lg font-medium text-white flex items-center justify-between">
                          {value}
                          {idx === 0 && <CircleCheck className="w-4 h-4 text-green-400" />}
                          {idx === 1 && <TriangleAlert className="w-4 h-4 text-amber-400" />}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <button className="mt-auto w-full py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium text-white border border-white/20">
                    Generate Detailed Report
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center text-center text-gray-500"
                >
                  <Package className="w-12 h-12 mb-4 opacity-20" />
                  <p>Select a factory section from the 3D model to view real-time analytics.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
