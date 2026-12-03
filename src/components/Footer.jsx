import React from 'react';
import { Mail, ArrowUp, Code } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/personalData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="text-slate-400 light:text-slate-600 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 neu-btn">
              <div className="w-full h-full bg-[#0b1018] light:bg-[#e8edf3] rounded-[10px] flex items-center justify-center">
                <Code className="w-4 h-4 text-cyan-400 light:text-cyan-700" />
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-100 light:text-slate-800 text-base">
                {personalData.name}
              </h4>
              <p className="text-xs text-slate-400 light:text-slate-600 font-mono">
                {personalData.roleTitle} • Greater Noida, India
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={personalData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/70 light:border-white/65 text-slate-400 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/70 light:border-white/65 text-slate-400 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalData.email}`}
              className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/70 light:border-white/65 text-slate-400 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl neu-btn bg-cyan-500/15 light:bg-[#e8edf3] text-cyan-400 light:text-cyan-700 border border-cyan-500/30 light:border-white/65 hover:bg-cyan-500 hover:text-slate-950 ml-2"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-6 text-center text-xs font-mono text-slate-400 light:text-slate-600">
          <p>© {currentYear} Aman Pujara. All rights reserved. Designed &amp; built for software development roles.</p>
        </div>
      </div>
    </footer>
  );
}
