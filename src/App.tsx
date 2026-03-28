import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AISection from './components/AISection';
import DigitalTwin from './components/DigitalTwin';
import PPCSimulator from './components/PPCSimulator';
import DashboardDemo from './components/DashboardDemo';
import Experience from './components/Experience';
import Contact from './components/Contact';
import RecruiterMode from './components/RecruiterMode';

export default function App() {
  const [recruiterMode, setRecruiterMode] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#00f0ff]/30 selection:text-white">
      <Navbar recruiterMode={recruiterMode} setRecruiterMode={setRecruiterMode} />
      
      <AnimatePresence mode="wait">
        {recruiterMode ? (
          <RecruiterMode key="recruiter" />
        ) : (
          <motion.main
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <About />
            <Skills />
            <Projects />
            <AISection />
            <DigitalTwin />
            <PPCSimulator />
            <DashboardDemo />
            <Experience />
            <Contact />
            
            {/* Footer */}
            <footer className="py-8 border-t border-white/10 bg-[#050505] text-center">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} Nikhil Waradkar. All rights reserved.
              </p>
              <p className="text-gray-600 text-xs mt-2 font-mono">
                Built with React, Three.js, and Framer Motion
              </p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
