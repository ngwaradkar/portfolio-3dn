import { motion } from 'motion/react';
import { Award, Clock, Target, Zap } from 'lucide-react';

const stats = [
  { id: 1, name: 'Years Experience', value: '11+', icon: Clock, color: 'text-[#00f0ff]' },
  { id: 2, name: 'SAP Implementations', value: '15+', icon: Target, color: 'text-[#7000ff]' },
  { id: 3, name: 'AI Projects Delivered', value: '8+', icon: Zap, color: 'text-[#ff003c]' },
  { id: 4, name: 'Industry Awards', value: '3', icon: Award, color: 'text-amber-400' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Architecting the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#7000ff]">Production Planning</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#00f0ff] to-[#7000ff] rounded-full" />
            </div>
            
            <p className="text-lg text-gray-400 leading-relaxed">
              As an Assistant Manager of Production Planning & Control (PPC) with over a decade of experience, I specialize in bridging the gap between traditional manufacturing and next-generation AI automation.
            </p>
            
            <p className="text-lg text-gray-400 leading-relaxed">
              My expertise lies in SAP PP/MM, MRP optimization, and capacity planning. Recently, I've spearheaded the transition from manual scheduling to AI-driven, autonomous planning systems, significantly reducing lead times and improving forecast accuracy.
            </p>
            
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Awarded for Excellence</h4>
                <p className="text-sm text-gray-500">Digital Transformation Using AI (2026)</p>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel p-6 rounded-2xl hover:bg-white/5 transition-colors group"
              >
                <stat.icon className={`w-8 h-8 mb-4 ${stat.color} group-hover:scale-110 transition-transform`} />
                <div className="text-4xl font-bold text-white mb-2 font-display">{stat.value}</div>
                <div className="text-sm text-gray-400 font-mono">{stat.name}</div>
              </motion.div>
            ))}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
