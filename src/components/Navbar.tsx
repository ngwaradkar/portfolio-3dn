import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Factory, Briefcase, Code, Brain, Mail, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'About', href: '#about', icon: Briefcase },
  { name: 'Skills', href: '#skills', icon: Code },
  { name: 'Projects', href: '#projects', icon: Factory },
  { name: 'AI in Mfg', href: '#ai', icon: Brain },
  { name: 'Contact', href: '#contact', icon: Mail },
];

export default function Navbar({ recruiterMode, setRecruiterMode }: { recruiterMode: boolean, setRecruiterMode: (v: boolean) => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent',
        isScrolled ? 'bg-black/80 backdrop-blur-md border-white/10 py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00f0ff] to-[#7000ff] flex items-center justify-center text-white font-bold text-xl">
              NW
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold tracking-tight text-white">Nikhil Waradkar</h1>
              <p className="text-xs text-[#00f0ff] font-mono">PPC & AI Specialist</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-[#00f0ff] transition-colors flex items-center gap-1.5"
              >
                <link.icon className="w-4 h-4" />
                {link.name}
              </a>
            ))}
            
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/20">
              <label className="flex items-center cursor-pointer gap-2">
                <span className="text-xs font-mono text-gray-400">Recruiter Mode</span>
                <div className="relative">
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={recruiterMode}
                    onChange={() => setRecruiterMode(!recruiterMode)}
                  />
                  <div className={cn("block w-10 h-6 rounded-full transition-colors", recruiterMode ? "bg-[#00f0ff]" : "bg-gray-700")}></div>
                  <div className={cn("dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform", recruiterMode ? "transform translate-x-4" : "")}></div>
                </div>
              </label>
              <a 
                href="#resume" 
                className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-medium transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Resume
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 py-4 px-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-gray-300 hover:text-[#00f0ff] transition-colors flex items-center gap-3 p-2 rounded-md hover:bg-white/5"
            >
              <link.icon className="w-5 h-5" />
              {link.name}
            </a>
          ))}
          <div className="h-px bg-white/10 my-2" />
          <div className="flex items-center justify-between p-2">
            <span className="text-sm font-mono text-gray-400">Recruiter Mode</span>
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={recruiterMode}
                  onChange={() => setRecruiterMode(!recruiterMode)}
                />
                <div className={cn("block w-10 h-6 rounded-full transition-colors", recruiterMode ? "bg-[#00f0ff]" : "bg-gray-700")}></div>
                <div className={cn("dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform", recruiterMode ? "transform translate-x-4" : "")}></div>
              </div>
            </label>
          </div>
        </motion.div>
      )}
    </header>
  );
}
