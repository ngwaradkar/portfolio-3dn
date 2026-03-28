import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CircleCheck } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Assistant Manager - Production Planning & Control',
    company: 'Rheinmetall Automotive India Pvt Ltd (BU Bearings)',
    location: 'Pune, Maharashtra, India',
    period: 'May 2018 - Present',
    type: 'In-House Planning',
    achievements: [
      'Automated end-to-end production scheduling by implementing AI-driven models to generate daily, weekly, and monthly plans, reducing manual planning time and increasing forecast accuracy.',
      'Engineered a dynamic Plan vs. Actual dashboard to monitor real-time production variances, enabling data-backed decision-making and rapid response to supply chain disruptions.',
      'Developed and managed detailed production schedules to ensure timely completion of manufacturing processes.',
      'Utilized SAP MRP to generate and manage production schedules and procurement plans.',
      'Oversaw tracking and management of material movements in SAP, including transfers, issues, and receipts.'
    ]
  },
  {
    id: 2,
    role: 'Senior Associate (PPC Department)',
    company: 'TATA MOTORS',
    location: 'Pune, Maharashtra, India',
    period: 'Jun 2014 - Apr 2018',
    type: 'Production Planning',
    achievements: [
      'Established and monitored production plans based on sales data, ensuring 100% schedule adherence.',
      'Managed daily sequencing of aggregates for the Xenon Trim, Chassis, and Final (TCF) lines to achieve high-volume production targets.',
      'Expertly used SAP IPMS (Integrated Production Management System) and aggregate scanning for real-time production tracking.',
      'Released schedules to suppliers and maintained strong relationships to ensure a steady flow of materials.',
      'Implemented WCQ (World Class Quality) under the SLT pillar and monitored SRT parameters for daily, weekly, and monthly compliance.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#050505] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional Journey</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00f0ff] to-[#7000ff] rounded-full mx-auto" />
        </motion.div>

        <div className="relative border-l-2 md:border-l-0 md:border-l-transparent md:before:content-[''] md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:-translate-x-px md:before:w-[2px] md:before:bg-white/10 ml-4 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`mb-16 relative pl-8 md:pl-0 flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 top-6 w-4 h-4 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff] z-10" />
              
              <div className="md:w-1/2" />
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                <div className="glass-panel p-6 md:p-8 rounded-2xl hover:bg-white/5 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00f0ff]/5 to-[#7000ff]/5 blur-2xl rounded-full group-hover:opacity-100 opacity-0 transition-opacity" />
                  
                  <div className="flex flex-col gap-4 relative z-10">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{exp.role}</h3>
                      <div className="text-[#00f0ff] font-medium text-lg flex items-center gap-2">
                        <Briefcase className="w-4 h-4" />
                        {exp.company}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400 font-mono">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>
                    </div>
                    
                    <div className="w-full h-px bg-white/10 my-2" />
                    
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                          <CircleCheck className="w-4 h-4 text-[#7000ff] shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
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
