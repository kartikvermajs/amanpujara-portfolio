import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, ArrowDown, ChevronRight, Sparkles, Terminal } from 'lucide-react';
import { learningRoadmap } from '../data/learningData';

export default function LearningRoadmap() {
  const [activeStep, setActiveStep] = useState(learningRoadmap[0]);

  return (
    <section id="learning" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Continuous Growth
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Software Engineering <span className="gradient-text">Learning Roadmap</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            A structured, continuous learning pathway from Java fundamentals to production-ready database microservices.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Roadmap Nodes Timeline */}
          <div className="lg:col-span-7 space-y-4">
            {learningRoadmap.map((item, idx) => {
              const isSelected = activeStep.step === item.step;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <div
                    onClick={() => setActiveStep(item)}
                    className={`glass-card p-4 sm:p-5 rounded-2xl cursor-pointer transition-all duration-200 border ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-500/10 light:bg-cyan-50 shadow-lg shadow-cyan-500/10'
                        : 'border-slate-800 light:border-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                            isSelected
                              ? 'bg-cyan-500 text-slate-950'
                              : 'bg-slate-900 light:bg-slate-200 text-slate-300 light:text-slate-700'
                          }`}
                        >
                          0{item.step}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-100 light:text-slate-900 text-sm sm:text-base">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-400 light:text-slate-600 line-clamp-1">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-mono px-2.5 py-1 rounded-md border ${item.badgeColor}`}
                        >
                          {item.status}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform ${
                            isSelected ? 'text-cyan-400 rotate-90' : 'text-slate-500'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {idx < learningRoadmap.length - 1 && (
                    <div className="flex justify-start ml-8 my-1 text-slate-600 light:text-slate-400">
                      <ArrowDown className="w-4 h-4 opacity-50" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Detailed Topic Breakdown Card */}
          <div className="lg:col-span-5 sticky top-24">
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-cyan-500/30 space-y-6 bg-slate-950/90 light:bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 light:border-slate-200 pb-4">
                <span className="text-xs font-mono text-cyan-400 font-bold tracking-wider">
                  ROADMAP STEP 0{activeStep.step}
                </span>
                <span className={`text-xs font-mono px-3 py-1 rounded-full border ${activeStep.badgeColor}`}>
                  {activeStep.status}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-100 light:text-slate-900">
                  {activeStep.title}
                </h3>
                <p className="text-sm text-slate-300 light:text-slate-600 mt-2 leading-relaxed">
                  {activeStep.description}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Core Concepts & Modules:
                </h4>
                <div className="space-y-2">
                  {activeStep.topics.map((topic, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 text-xs sm:text-sm text-slate-200 light:text-slate-800 flex items-center gap-2.5 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300 light:text-cyan-800 flex items-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-cyan-400" />
                <span>
                  Every step is backed by practical GitHub code snippets, exercises, and application projects.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
