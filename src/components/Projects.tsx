import { motion } from 'motion/react';
import { ArrowUpRight, BarChart2, Cpu, Database } from 'lucide-react';

const projects = [
  {
    title: 'AI Production Planning System',
    description: 'Spearheaded the transition from manual entry to fully automated, AI-driven workflows for PPC/SCM reporting.',
    problem: 'Manual planning was time-consuming, prone to human error, and lacked real-time adaptability to supply chain disruptions.',
    solution: 'Engineered AI models to generate daily, weekly, and monthly production plans based on historical data, current inventory, and demand forecasts.',
    impact: 'Significantly reduced manual planning time by 75% and increased forecast accuracy by 40%.',
    icon: Cpu,
    color: 'from-[#00f0ff] to-blue-500',
    tags: ['AI/ML', 'Python', 'SAP Integration', 'Automation'],
  },
  {
    title: 'Dynamic Plan vs Actual Dashboard',
    description: 'Developed a real-time analytics dashboard to monitor production variances and enable data-backed responses.',
    problem: 'Lack of visibility into real-time production status led to delayed responses to bottlenecks and missed targets.',
    solution: 'Integrated shop floor data with SAP IPMS to create a live dashboard visualizing planned vs actual output, OEE, and downtime reasons.',
    impact: 'Improved schedule adherence to 100% and reduced downtime response time by 60%.',
    icon: BarChart2,
    color: 'from-[#7000ff] to-purple-500',
    tags: ['PowerBI', 'Data Analytics', 'Real-time Monitoring', 'KPIs'],
  },
  {
    title: 'SAP MRP Optimization',
    description: 'Overhauled the Material Requirements Planning process to ensure optimal stock levels and reduce excess inventory.',
    problem: 'Inaccurate MRP runs resulted in frequent stockouts of critical components and overstocking of slow-moving items.',
    solution: 'Refined master data parameters, implemented dynamic safety stock calculations, and automated regular MRP runs aligned with demand forecasts.',
    impact: 'Reduced excess inventory by 25% and improved inventory turnover rates while eliminating critical shortages.',
    icon: Database,
    color: 'from-[#ff003c] to-rose-500',
    tags: ['SAP PP/MM', 'Inventory Management', 'Supply Chain', 'Optimization'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Industrial Case Studies</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00f0ff] to-[#7000ff] rounded-full mx-auto" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Real-world applications of technology solving complex manufacturing challenges.
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-panel rounded-3xl overflow-hidden flex flex-col lg:flex-row group"
            >
              {/* Visual Side */}
              <div className="lg:w-2/5 relative p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10 bg-gradient-to-br from-white/5 to-transparent">
                <div className="absolute inset-0 bg-gradient-to-br opacity-20 group-hover:opacity-30 transition-opacity duration-500" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
                
                <div className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-2xl transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  <project.icon className="w-16 h-16 text-white" />
                </div>
              </div>

              {/* Content Side */}
              <div className="lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
                  <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
                
                <p className="text-gray-400 mb-8 text-lg">{project.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="space-y-2">
                    <h4 className="text-sm font-mono text-[#ff003c] uppercase tracking-wider">Problem</h4>
                    <p className="text-sm text-gray-300">{project.problem}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-mono text-[#00f0ff] uppercase tracking-wider">Solution</h4>
                    <p className="text-sm text-gray-300">{project.solution}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-mono text-[#7000ff] uppercase tracking-wider">Impact</h4>
                    <p className="text-sm text-gray-300 font-medium">{project.impact}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
