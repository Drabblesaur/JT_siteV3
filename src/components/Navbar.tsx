import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-6 md:py-8 px-6 md:px-16 text-black dark:text-white">
      {/* Desktop Layout */}
      <div className="hidden md:flex max-w-7xl mx-auto items-center justify-between text-sm font-medium tracking-wide font-mono">
        <Link to="/about" className="hover:bg-[#ACE1AF] hover:text-black px-3 py-1.5 rounded-md transition-colors">About</Link>
        <Link to="/projects" className="hover:bg-[#ACE1AF] hover:text-black px-3 py-1.5 rounded-md transition-colors">Projects</Link>
        <Logo className="w-16 h-16 md:w-20 md:h-20" />
        <Link to="/resume" className="hover:bg-[#ACE1AF] hover:text-black px-3 py-1.5 rounded-md transition-colors">Resume</Link>
        <Link to="/contact" className="hover:bg-[#ACE1AF] hover:text-black px-3 py-1.5 rounded-md transition-colors">Contact</Link>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex items-center justify-between font-mono relative z-50">
        <Logo className="w-12 h-12" />
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-2 hover:bg-[#ACE1AF] hover:text-black rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#E5E5E5] dark:bg-neutral-900 shadow-xl flex flex-col font-mono text-center border-t border-black/10 dark:border-white/10">
          <Link to="/about" onClick={() => setIsOpen(false)} className="py-4 hover:bg-[#ACE1AF] hover:text-black transition-colors border-b border-black/5 dark:border-white/5">About</Link>
          <Link to="/projects" onClick={() => setIsOpen(false)} className="py-4 hover:bg-[#ACE1AF] hover:text-black transition-colors border-b border-black/5 dark:border-white/5">Projects</Link>
          <Link to="/resume" onClick={() => setIsOpen(false)} className="py-4 hover:bg-[#ACE1AF] hover:text-black transition-colors border-b border-black/5 dark:border-white/5">Resume</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="py-4 hover:bg-[#ACE1AF] hover:text-black transition-colors">Contact</Link>
        </div>
      )}
    </nav>
  );
}
