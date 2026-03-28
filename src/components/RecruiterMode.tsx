import { motion } from 'motion/react';
import { Download, Mail, Phone, MapPin, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function RecruiterMode() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white text-gray-900 pt-24 pb-12 font-sans"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-2 border-gray-200 pb-8 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Nikhil Waradkar</h1>
            <h2 className="text-xl text-blue-600 font-medium mb-4">Assistant Manager - Production Planning & Control</h2>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <a href="mailto:ngwaradkar@gmail.com" className="flex items-center gap-1 hover:text-blue-600">
                <Mail className="w-4 h-4" /> ngwaradkar@gmail.com
              </a>
              <a href="tel:+918668634502" className="flex items-center gap-1 hover:text-blue-600">
                <Phone className="w-4 h-4" /> +91-8668634502
              </a>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" /> Pune, Maharashtra, India
              </span>
            </div>
          </div>
          
          <button className="mt-6 md:mt-0 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </div>

        {/* Summary */}
        <div className="mb-10">
          <p className="text-gray-700 leading-relaxed">
            Experienced in Production Planning & Control with over 11 years of expertise in in-house and subcontract planning, raw material management, and SAP MRP activities. Proven track record in optimizing production schedules, inventory management, and cross-functional collaboration. Available to join within one month.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Main Column */}
          <div className="md:col-span-2 space-y-10">
            {/* Experience */}
            <section>
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-6 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600" /> Experience
              </h3>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">Assistant Manager-Production Planning & Control</h4>
                      <div className="text-blue-600 font-medium">Rheinmetall Automotive India PVT LTD (BU Bearings)</div>
                    </div>
                    <span className="text-sm text-gray-500 font-medium whitespace-nowrap">May 2018 - Present</span>
                  </div>
                  
                  <div className="space-y-4 text-gray-700 text-sm">
                    <div>
                      <strong className="text-gray-900">In-House Planning:</strong>
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>Developed and managed detailed production schedules to ensure timely completion.</li>
                        <li>Coordinated with production teams to optimize workflow and resource utilization.</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-gray-900">SAP MRP & Inventory:</strong>
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>Utilized SAP MRP to generate and manage production schedules and procurement plans.</li>
                        <li>Oversaw tracking and management of material movements in SAP.</li>
                        <li>Implemented and maintained effective inventory management practices.</li>
                      </ul>
                    </div>
                    <div>
                      <strong className="text-gray-900">AI & Automation Initiatives:</strong>
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>Automated end-to-end production scheduling by implementing AI-driven models.</li>
                        <li>Engineered a dynamic Plan vs. Actual dashboard to monitor real-time variances.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">Senior Associate (PPC Department)</h4>
                      <div className="text-blue-600 font-medium">TATA MOTORS, PUNE</div>
                    </div>
                    <span className="text-sm text-gray-500 font-medium whitespace-nowrap">Jun 2014 - Apr 2018</span>
                  </div>
                  
                  <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-gray-700">
                    <li>Established and monitored production plans based on sales data, ensuring 100% schedule adherence.</li>
                    <li>Managed daily sequencing of aggregates for the Xenon Trim, Chassis, and Final (TCF) lines.</li>
                    <li>Expertly used SAP IPMS and aggregate scanning for real-time production tracking.</li>
                    <li>Released schedules to suppliers and maintained strong relationships to ensure steady flow.</li>
                    <li>Implemented WCQ (World Class Quality) under the SLT pillar.</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            {/* Skills */}
            <section>
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-6">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['Production Planning', 'SAP PP', 'SAP MM', 'MRP', 'Inventory Management', 'Data Analysis', 'AI Automation', 'Capacity Planning', 'Process Optimization'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-md text-sm font-medium border border-gray-200">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" /> Education
              </h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-gray-900">Diploma in Mechanical Engineering</h4>
                  <div className="text-sm text-gray-600">RMCET, Ratnagiri</div>
                  <div className="text-xs text-gray-500">Jun 2010 - May 2013</div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">SAP PP/MM</h4>
                  <div className="text-sm text-gray-600">Pune Institute of SAP</div>
                  <div className="text-xs text-gray-500">May 2019 - Oct 2019</div>
                </div>
              </div>
            </section>

            {/* Awards */}
            <section>
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-2 mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" /> Awards
              </h3>
              
              <div>
                <h4 className="font-bold text-gray-900">Excellence in Digital Transformation Using AI</h4>
                <div className="text-xs text-gray-500 mb-2">2026</div>
                <p className="text-sm text-gray-700">
                  Recognized for successfully leading digital transformation in manufacturing through AI-driven automation and real-time analytics.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
