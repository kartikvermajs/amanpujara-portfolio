import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Cpu,
  Layers
} from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-[#111824] light:bg-[#e4e9f0] border border-slate-800/70 light:border-white/65 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Modal Header */}
          <div className="p-6 sm:p-8 border-b border-slate-800/70 light:border-slate-300/60 flex items-start justify-between gap-4 bg-[#0b1018]/80 light:bg-[#dfe5ed]">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold neu-inset bg-cyan-500/10 light:bg-[#d7dee8] text-cyan-400 light:text-cyan-700 border border-cyan-500/20 light:border-white/55">
                {project.status}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 light:text-slate-800 tracking-tight">
                {project.title}
              </h3>
              <p className="text-sm text-slate-300 light:text-slate-600">
                {project.shortDescription}
              </p>
            </div>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/60 light:border-white/60 text-slate-400 light:text-slate-600 hover:text-slate-100 light:hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body - Scrollable */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed">
            {/* Tech Stack Badges */}
            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 light:text-slate-600 mb-2 font-semibold">
                Tech Stack &amp; Libraries:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg neu-inset bg-cyan-500/10 light:bg-[#dce2ea] border border-cyan-500/20 light:border-white/55 text-cyan-400 light:text-cyan-700 font-mono text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl neu-inset bg-[#090d14]/75 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 space-y-2">
                <h4 className="font-bold text-rose-400 light:text-rose-700 flex items-center gap-2 text-sm">
                  <AlertCircle className="w-4 h-4" /> The Problem
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-2xl neu-inset bg-[#090d14]/75 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 space-y-2">
                <h4 className="font-bold text-emerald-400 light:text-emerald-700 flex items-center gap-2 text-sm">
                  <Lightbulb className="w-4 h-4" /> The Solution
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-100 light:text-slate-800 flex items-center gap-2 text-base">
                <Cpu className="w-4 h-4 text-cyan-400 light:text-cyan-700" /> Key Features &amp; Capabilities
              </h4>
              <ul className="space-y-2">
                {project.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 light:text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 light:text-cyan-700 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What I Learned */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-100 light:text-slate-800 flex items-center gap-2 text-base">
                <Layers className="w-4 h-4 text-sky-400 light:text-sky-700" /> Engineering Takeaways &amp; What I Learned
              </h4>
              <ul className="space-y-2">
                {project.whatILearned.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 light:text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 light:bg-sky-600 shrink-0 mt-2"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Future Improvements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl neu-inset bg-[#090d14]/70 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 space-y-2">
                <h5 className="font-bold text-amber-400 light:text-amber-700 text-xs uppercase font-mono tracking-wide">
                  Challenges Faced
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-300 light:text-slate-600">
                  {project.challenges.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl neu-inset bg-[#090d14]/70 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 space-y-2">
                <h5 className="font-bold text-purple-400 light:text-purple-700 text-xs uppercase font-mono tracking-wide">
                  Future Roadmap
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-300 light:text-slate-600">
                  {project.futureImprovements.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="p-6 bg-[#0b1018]/90 light:bg-[#dfe5ed] border-t border-slate-800/70 light:border-slate-300/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm neu-cta transition-colors"
                >
                  <GithubIcon className="w-4 h-4" /> View GitHub Repository
                </a>
              )}

              {project.hasLiveDemo && project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/60 light:border-white/60 text-slate-100 light:text-slate-800 font-semibold text-xs sm:text-sm"
                >
                  <ExternalLink className="w-4 h-4 text-cyan-400 light:text-cyan-700" /> Live Demo
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 light:text-slate-600 hover:text-slate-200 light:hover:text-slate-900 transition-colors"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
