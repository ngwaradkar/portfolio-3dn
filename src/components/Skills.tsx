import { motion } from 'motion/react';
import { Database, TrendingUp, Settings, Cpu, BarChart, Layers } from 'lucide-react';

const skills = [
  {
    category: 'SAP PP/MM',
    percentage: 95,
    icon: Database,
    color: 'from-blue-500 to-cyan-400',
    description: 'Master Data, MRP, Production Orders, Inventory Management',
  },
  {
    category: 'Production Planning',
    percentage: 90,
    icon: Settings,
    color: 'from-purple-500 to-indigo-400',
    description: 'Capacity Planning, Scheduling, Sequencing, Line Balancing',
  },
  {
    category: 'AI Automation',
    percentage: 85,
    icon: Cpu,
    color: 'from-pink-500 to-rose-400',
    description: 'Predictive Maintenance, Automated Scheduling, ML Models',
  },
  {
    category: 'Data Analytics',
    percentage: 80,
    icon: BarChart,
    color: 'from-emerald-500 to-teal-400',
    description: 'PowerBI, Tableau, Plan vs Actual Dashboards, KPI Tracking',
  },
  {
    category: 'Inventory Optimization',
    percentage: 88,
    icon: TrendingUp,
    color: 'from-orange-500 to-amber-400',
    description: 'Safety Stock, Reorder Point, ABC Analysis, JIT',
  },
  {
    category: 'Process Optimization',
    percentage: 92,
    icon: Layers,
    color: 'from-cyan-500 to-blue-400',
    description: 'Lean Manufacturing, Six Sigma, Continuous Improvement',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Competencies</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00f0ff] to-[#7000ff] rounded-full mx-auto" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A unique blend of traditional manufacturing expertise and modern data-driven technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:neon-border transition-all duration-300"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <skill.icon className="w-24 h-24" />
              </div>
              
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{skill.category}</h3>
                <p className="text-sm text-gray-400 mb-6 h-10">{skill.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-gray-500">
                    <span>Proficiency</span>
                    <span>{skill.percentage}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
