import { motion } from 'motion/react';
import { Brain, Network, Zap, Eye } from 'lucide-react';

const features = [
  {
    title: 'Predictive Planning',
    description: 'AI algorithms analyze historical data, seasonality, and market trends to forecast demand with high accuracy, reducing overstock and stockouts.',
    icon: Brain,
    color: 'text-[#00f0ff]',
    bg: 'bg-[#00f0ff]/10',
  },
  {
    title: 'Bottleneck Detection',
    description: 'Machine learning models identify potential production bottlenecks before they occur by analyzing machine performance and material flow.',
    icon: Eye,
    color: 'text-[#ff003c]',
    bg: 'bg-[#ff003c]/10',
  },
  {
    title: 'Autonomous Scheduling',
    description: 'Dynamic scheduling algorithms automatically adjust production plans in real-time based on machine breakdowns, material shortages, or rush orders.',
    icon: Zap,
    color: 'text-[#7000ff]',
    bg: 'bg-[#7000ff]/10',
  },
  {
    title: 'Supply Chain Optimization',
    description: 'AI optimizes inventory levels across the entire supply chain, minimizing holding costs while ensuring material availability for production.',
    icon: Network,
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
  },
];

export default function AISection() {
  return (
    <section id="ai" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7000ff]/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Brain className="w-4 h-4 text-[#00f0ff]" />
              <span className="text-sm font-mono text-gray-300 uppercase tracking-wider">The Future is Now</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Transforming PPC with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#7000ff] neon-text">Artificial Intelligence</span>
            </h2>
            
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              In modern manufacturing, traditional planning methods are no longer sufficient. By integrating AI and machine learning into Production Planning & Control, we can move from reactive firefighting to proactive, autonomous optimization.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-panel p-6 rounded-2xl hover:bg-white/5 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Futuristic Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-3xl overflow-hidden neon-border-purple bg-black/50 flex items-center justify-center"
          >
            {/* Abstract AI Neural Network Visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Central Node */}
                <motion.div 
                  animate={{ 
                    boxShadow: ['0 0 20px rgba(0,240,255,0.5)', '0 0 60px rgba(0,240,255,0.8)', '0 0 20px rgba(0,240,255,0.5)'],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-[#00f0ff] to-[#7000ff] rounded-full z-20 flex items-center justify-center"
                >
                  <Brain className="w-10 h-10 text-white" />
                </motion.div>

                {/* Orbiting Nodes */}
                {[...Array(6)].map((_, i) => {
                  const angle = (i * Math.PI * 2) / 6;
                  const radius = 150;
                  const x = `calc(50% + ${Math.cos(angle) * radius}px)`;
                  const y = `calc(50% + ${Math.sin(angle) * radius}px)`;
                  
                  return (
                    <motion.div
                      key={i}
                      initial={{ x: '50%', y: '50%', opacity: 0 }}
                      animate={{ x, y, opacity: 1 }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className="absolute w-12 h-12 bg-[#0a0a0a] border border-[#00f0ff]/50 rounded-full z-10 flex items-center justify-center"
                      style={{ left: 0, top: 0, transform: 'translate(-50%, -50%)' }}
                    >
                      <div className="w-2 h-2 bg-[#00f0ff] rounded-full animate-pulse" />
                      
                      {/* Connecting Line */}
                      <svg className="absolute top-1/2 left-1/2 w-[150px] h-2 -z-10" style={{ transformOrigin: '0 50%', transform: `rotate(${angle + Math.PI}rad)` }}>
                        <motion.line 
                          x1="0" y1="1" x2="150" y2="1" 
                          stroke="url(#grad)" strokeWidth="2"
                          strokeDasharray="5,5"
                          animate={{ strokeDashoffset: [0, -20] }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <defs>
                          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#7000ff" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </motion.div>
                  );
                })}

                {/* Data Flow Particles */}
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={`particle-${i}`}
                    initial={{ 
                      x: `calc(50% + ${(Math.random() - 0.5) * 400}px)`, 
                      y: `calc(50% + ${(Math.random() - 0.5) * 400}px)`,
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{ 
                      x: '50%', 
                      y: '50%',
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 2 + Math.random() * 2, 
                      repeat: Infinity, 
                      delay: Math.random() * 2,
                      ease: "easeInOut"
                    }}
                    className="absolute w-1 h-1 bg-[#ff003c] rounded-full shadow-[0_0_10px_#ff003c]"
                  />
                ))}
              </div>
            </div>
            
            <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-xl border border-[#00f0ff]/30">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-[#00f0ff]">SYSTEM STATUS</span>
                <span className="text-xs font-mono text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> ONLINE
                </span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#00f0ff] to-[#7000ff]"
                  animate={{ width: ['40%', '80%', '60%', '95%', '70%'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-mono">
                <span>PROCESSING DATA</span>
                <span>OPTIMIZING SCHEDULE</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
