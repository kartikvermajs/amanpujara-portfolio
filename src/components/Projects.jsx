import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Sparkles, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/projectsData';
import ProjectModal from './ProjectModal';
import ProjectPreview from './ProjectPreview';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset bg-[#090d14]/75 light:bg-[#dce2ea] border border-cyan-500/20 light:border-white/55 text-cyan-400 light:text-cyan-700 text-xs font-mono uppercase tracking-wider mb-3">
            Projects Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-800 tracking-tight">
            Featured <span className="gradient-text">Development Work</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-2xl">
            Hands-on applications and programming work built across Java, Spring Boot, React, Python, and MySQL.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Premium 2-Column Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group glass-card rounded-3xl hover:border-cyan-500/50 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 glow-on-hover"
            >
              <div className="space-y-5">
                {/* Large Visual Preview */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer transition-transform duration-300 group-hover:scale-[1.015]"
                >
                  <ProjectPreview type={project.previewType} />
                </div>

                {/* Category & Status */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 light:text-cyan-700">
                    <Sparkles className="w-3.5 h-3.5" />
                    {project.category}
                  </span>
                  <span
                    className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded-full border neu-inset ${
                      project.statusType === 'completed'
                        ? 'bg-emerald-500/10 light:bg-[#dce2ea] text-emerald-400 light:text-emerald-700 border-emerald-500/30 light:border-emerald-600/30'
                        : 'bg-amber-500/10 light:bg-[#dce2ea] text-amber-400 light:text-amber-700 border-amber-500/30 light:border-amber-600/30'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-2.5">
                  <h3 className="text-2xl font-extrabold text-slate-100 light:text-slate-800 group-hover:text-cyan-400 light:group-hover:text-cyan-700 transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg neu-inset bg-[#090d14]/80 light:bg-[#dce2ea] text-cyan-300 light:text-cyan-800 font-mono text-xs border border-slate-800/60 light:border-white/55"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800/70 light:border-slate-300/60 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm neu-cta transition-all transform hover:-translate-y-0.5"
                >
                  <Layers className="w-4 h-4" />
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] hover:bg-[#161f2e] light:hover:bg-[#eef2f6] text-slate-200 light:text-slate-800 border border-slate-800/70 light:border-white/65 font-semibold text-xs sm:text-sm"
                  >
                    <GithubIcon className="w-4 h-4 text-cyan-400 light:text-cyan-700" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.hasLiveDemo && project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] hover:bg-[#161f2e] light:hover:bg-[#eef2f6] text-cyan-400 light:text-cyan-700 border border-cyan-500/30 light:border-white/65 font-semibold text-xs sm:text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detailed Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
