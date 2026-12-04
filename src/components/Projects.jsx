import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Info, X, CheckCircle2, AlertCircle, Lightbulb, Cpu, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/projectsData';
import ProjectPreview from './ProjectPreview';

export default function Projects() {
  const [flippedId, setFlippedId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const scrollRef = useRef(null);
  const [showFade, setShowFade] = useState(true);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const isBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    setShowFade(!isBottom);
  };

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  const handleCardClick = (id, e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;
    setFlippedId(flippedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-7 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 md:mb-6">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-8" />
          <p className="text-lg md:text-xl text-muted">
            A selection of hands-on applications and programming work built across Java, Spring Boot, React, Python, and MySQL.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="perspective-[1000px] [-webkit-perspective:1000px] h-112.5 cursor-pointer"
              onClick={(e) => handleCardClick(project.id, e)}
            >
              <div
                className={`relative w-full h-full transform-gpu transition-transform duration-700 transform-3d [-webkit-transform-style:preserve-3d] ${
                  flippedId === project.id
                    ? 'transform-[rotateY(180deg)_translateZ(0)] [-webkit-transform:rotateY(180deg)_translateZ(0)]'
                    : ''
                }`}
              >
                {/* Front Face */}
                <div
                  className={`absolute inset-0 w-full h-full bg-card shadow-extruded border-none rounded-[32px] overflow-hidden flex flex-col group backface-hidden [-webkit-backface-visibility:hidden] transform-[translateZ(0)] [-webkit-transform:translateZ(0)] ${
                    flippedId === project.id ? 'pointer-events-none' : 'pointer-events-auto'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative w-full h-48 sm:h-52 md:h-56 overflow-hidden transition-transform duration-500 group-hover:scale-105">
                    <ProjectPreview type={project.previewType} />
                  </div>

                  <div className="p-4 pt-4 flex flex-col grow z-10">
                    <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-muted text-sm leading-relaxed mb-6 grow line-clamp-3">
                      {project.shortDescription}
                    </p>

                    <div className="relative overflow-hidden mt-auto">
                      <div className="pointer-events-none absolute left-0 top-0 h-full w-10 bg-gradient-to-r from-card to-transparent z-10" />
                      <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-card to-transparent z-10" />

                      <div className="flex gap-2 w-max animate-marquee">
                        {[...project.techStack, ...project.techStack].map((tech, i) => (
                          <span
                            key={i}
                            className="whitespace-nowrap text-xs font-medium px-3 py-1.5 bg-card shadow-inset-small text-muted rounded-lg"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 text-xs font-semibold text-accent/80 opacity-0 group-hover:opacity-100 transition-opacity text-center flex items-center justify-center gap-2">
                      Click to flip
                    </div>
                  </div>
                </div>

                {/* Back Face */}
                <div
                  className={`absolute inset-0 w-full h-full bg-card border-none shadow-extruded-hover rounded-[32px] overflow-hidden flex flex-col justify-center items-center p-8 transform-[rotateY(180deg)_translateZ(0)] [-webkit-transform:rotateY(180deg)_translateZ(0)] backface-hidden [-webkit-backface-visibility:hidden] ${
                    flippedId === project.id ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <h3 className="text-2xl font-bold mb-8 text-foreground text-center">
                    {project.title}
                  </h3>

                  <div className="flex flex-col gap-4 w-full max-w-50">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full py-3 px-4 bg-card text-foreground shadow-extruded-small rounded-2xl hover:shadow-extruded hover:-translate-y-0.5 active:translate-y-px active:shadow-inset-small transition-all duration-300 font-medium border-none"
                      >
                        <GithubIcon className="w-5 h-5" />
                        Visit GitHub
                      </a>
                    )}

                    {project.hasLiveDemo && project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full py-3 px-4 bg-accent text-white shadow-extruded-small rounded-2xl hover:shadow-extruded hover:-translate-y-0.5 active:translate-y-px active:shadow-inset-small transition-all duration-300 font-medium"
                      >
                        <ExternalLink className="w-5 h-5" />
                        Visit Live App
                      </a>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="flex items-center justify-center gap-3 w-full py-3 px-4 bg-card shadow-extruded-small text-accent rounded-2xl hover:shadow-extruded hover:-translate-y-0.5 active:translate-y-px active:shadow-inset-small transition-all duration-300 font-medium mt-2 cursor-pointer"
                    >
                      <Info className="w-5 h-5" />
                      About Project
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" />

          <div
            className="relative w-full max-w-3xl bg-card border-none shadow-extruded rounded-[32px] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-64 w-full">
              <ProjectPreview type={selectedProject.previewType} />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-background/60 hover:bg-background/90 text-foreground rounded-full backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative">
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto custom-scrollbar space-y-6"
              >
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                    {selectedProject.title}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold px-4 py-1.5 bg-card shadow-inset-small border-none text-accent rounded-xl"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-muted leading-relaxed text-sm sm:text-base">
                  {selectedProject.shortDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-card shadow-inset-small space-y-2">
                    <h4 className="font-bold text-foreground flex items-center gap-2 text-sm">
                      <AlertCircle className="w-4 h-4 text-accent" /> The Problem
                    </h4>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-card shadow-inset-small space-y-2">
                    <h4 className="font-bold text-foreground flex items-center gap-2 text-sm">
                      <Lightbulb className="w-4 h-4 text-accent" /> The Solution
                    </h4>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-foreground flex items-center gap-2 text-base">
                    <Cpu className="w-4 h-4 text-accent" /> Key Features &amp; Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-foreground flex items-center gap-2 text-base">
                    <Layers className="w-4 h-4 text-accent" /> Engineering Takeaways
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.whatILearned.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-2.5 bg-card shadow-extruded-small text-foreground rounded-xl hover:shadow-extruded transition-all font-medium text-sm"
                    >
                      <GithubIcon className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                  {selectedProject.hasLiveDemo && selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-2.5 bg-accent text-white rounded-xl shadow-extruded-small hover:shadow-extruded transition-all font-medium text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live
                    </a>
                  )}
                </div>
              </div>
              {showFade && (
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
