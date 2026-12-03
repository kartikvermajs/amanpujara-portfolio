import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench, FileCode2, Code2, X } from 'lucide-react';
import { skillsCategories } from '../data/skillsData';

const getCategoryIcon = (iconName, className = 'w-5 h-5') => {
  switch (iconName) {
    case 'Layout':
      return <Layout className={`${className} text-sky-400 light:text-sky-700`} />;
    case 'Server':
      return <Server className={`${className} text-emerald-400 light:text-emerald-700`} />;
    case 'Database':
      return <Database className={`${className} text-cyan-400 light:text-cyan-700`} />;
    case 'Wrench':
      return <Wrench className={`${className} text-amber-400 light:text-amber-700`} />;
    case 'FileCode2':
      return <FileCode2 className={`${className} text-indigo-400 light:text-indigo-700`} />;
    default:
      return <Code2 className={`${className} text-cyan-400 light:text-cyan-700`} />;
  }
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filterTabs = ['All', ...skillsCategories.map((c) => c.category)];

  const visibleCategories =
    selectedCategory === 'All'
      ? skillsCategories
      : skillsCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset bg-[#090d14]/75 light:bg-[#d7dee8] border border-cyan-500/20 light:border-white/55 text-cyan-400 light:text-cyan-700 text-xs font-mono uppercase tracking-wider mb-3">
            Technical Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-800 tracking-tight">
            Technical Skills &amp; <span className="gradient-text">Capabilities</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Technologies and tools I use across full-stack projects, Java backend development, databases, and structured content workflows.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Interactive Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                onClick={() => setSelectedCategory(tab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold neu-cta'
                    : 'neu-btn bg-[#111824]/90 light:bg-[#e8edf3] text-slate-300 light:text-slate-700 border-slate-800/70 light:border-white/65 hover:border-cyan-500/40 hover:text-cyan-400 light:hover:text-cyan-700'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="glass-card p-6 sm:p-7 rounded-3xl hover:border-cyan-500/40 transition-all duration-300 space-y-5 glow-on-hover"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl neu-inset bg-[#090d14]/80 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 shrink-0">
                  {getCategoryIcon(cat.iconName, 'w-4 h-4')}
                </div>
                <h3 className="font-bold text-xl text-slate-100 light:text-slate-800 tracking-tight">
                  {cat.category}
                </h3>
              </div>

              {/* Compact Neumorphic Skill Pills */}
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => {
                  const isActive = selectedSkill?.name === skill.name;
                  return (
                    <button
                      type="button"
                      key={skill.name}
                      onClick={() =>
                        setSelectedSkill(
                          isActive ? null : { ...skill, category: cat.category, accent: cat.accent }
                        )
                      }
                      title={`${skill.summary} — ${skill.context}`}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'neu-inset bg-[#090d14]/90 light:bg-[#dce2ea] border-cyan-500/50 light:border-cyan-600/45 text-cyan-400 light:text-cyan-700'
                          : 'neu-btn bg-[#151e2e]/95 light:bg-[#e8edf3] border-slate-800/60 light:border-white/70 text-slate-200 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700 hover:border-cyan-500/40'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Selected Skill Detail Strip (shown when a skill pill is clicked) */}
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 glass-card p-4 sm:p-5 rounded-2xl flex items-start sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`font-bold text-sm sm:text-base ${selectedSkill.accent}`}>
                  {selectedSkill.name}
                </span>
                <span className="text-xs font-mono text-slate-400 light:text-slate-600">
                  • {selectedSkill.summary}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600">
                {selectedSkill.context}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              aria-label="Clear selected skill"
              className="p-2 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/60 light:border-white/60 text-slate-400 light:text-slate-600 hover:text-slate-100 light:hover:text-slate-900 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
