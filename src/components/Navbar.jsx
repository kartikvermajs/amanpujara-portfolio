import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, Code } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/personalData';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav bg-[#0b1018]/85 light:bg-[#e4e9f0]/88 border-b border-slate-800/60 light:border-white/50 shadow-lg shadow-black/25 light:shadow-[0_6px_20px_rgba(163,177,198,0.32)]'
          : 'bg-transparent py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 neu-btn group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0b1018] light:bg-[#e8edf3] rounded-[10px] flex items-center justify-center">
                <Code className="w-5 h-5 text-cyan-400 light:text-cyan-700" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-lg tracking-tight text-slate-100 light:text-slate-800 flex items-center gap-1.5">
                {personalData.name}
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </span>
              <span className="text-[11px] text-slate-400 light:text-slate-600 font-mono">
                Full Stack Aspirant
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 neu-inset bg-[#090d14]/85 light:bg-[#dce2ea]/90 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-slate-800/60 light:border-white/55"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 font-semibold neu-cta'
                      : 'text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700 hover:bg-slate-800/40 light:hover:bg-[#e8edf3]/80'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark/light theme"
              className="p-2.5 rounded-xl neu-btn bg-[#111824]/90 light:bg-[#e8edf3] border border-slate-800/60 light:border-white/65 text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700 hover:border-cyan-500/40"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            <a
              href={personalData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="hidden sm:flex p-2.5 rounded-xl neu-btn bg-[#111824]/90 light:bg-[#e8edf3] border border-slate-800/60 light:border-white/65 text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700 hover:border-cyan-500/40"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hidden sm:flex p-2.5 rounded-xl neu-btn bg-[#111824]/90 light:bg-[#e8edf3] border border-slate-800/60 light:border-white/65 text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700 hover:border-cyan-500/40"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden p-2.5 rounded-xl neu-btn bg-[#111824]/90 light:bg-[#e8edf3] border border-slate-800/60 light:border-white/65 text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-nav bg-[#0b1018]/95 light:bg-[#e4e9f0]/95 border-b border-slate-800/70 light:border-white/60 px-4 py-4 space-y-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-semibold neu-cta'
                    : 'text-slate-300 light:text-slate-700 hover:bg-slate-800/50 light:hover:bg-[#dce2ea]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="flex items-center gap-3 pt-2 border-t border-slate-800/80 light:border-slate-300/60">
            <a
              href={personalData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/60 light:border-white/60 text-xs font-medium text-slate-300 light:text-slate-700"
            >
              <GithubIcon className="w-4 h-4 text-cyan-400 light:text-cyan-700" /> GitHub
            </a>
            <a
              href={personalData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/60 light:border-white/60 text-xs font-medium text-slate-300 light:text-slate-700"
            >
              <LinkedinIcon className="w-4 h-4 text-cyan-400 light:text-cyan-700" /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
