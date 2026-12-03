import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  ArrowRightCircle
} from 'lucide-react';
import { experienceData } from '../data/experienceData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset bg-[#090d14]/75 light:bg-[#dce2ea] border border-cyan-500/20 light:border-white/55 text-cyan-400 light:text-cyan-700 text-xs font-mono uppercase tracking-wider mb-3">
            Corporate Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-800 tracking-tight">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-2xl">
            Prior MNC corporate experience in structured content publishing and XML-based production workflows.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto">
          {experienceData.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative pl-6 sm:pl-8 border-l-2 border-slate-800/80 light:border-slate-300/80 space-y-6"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 ring-4 ring-[#0b1018] light:ring-[#e4e9f0] shadow-lg shadow-cyan-500/40" />

              {/* Card Container */}
              <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/70 light:border-slate-300/60 pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-block px-2.5 py-1 rounded-md neu-inset bg-[#090d14]/80 light:bg-[#dce2ea] text-slate-300 light:text-slate-700 text-xs font-mono font-medium">
                        {exp.employmentStatus}
                      </span>
                      <span className="inline-block px-2.5 py-1 rounded-md neu-inset bg-cyan-500/10 light:bg-[#dce2ea] text-cyan-400 light:text-cyan-700 border border-cyan-500/20 light:border-white/55 text-xs font-mono font-medium">
                        {exp.department}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-100 light:text-slate-800">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-lg font-semibold text-cyan-400 light:text-cyan-700 mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs text-slate-400 light:text-slate-600 font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400 light:text-cyan-700" />
                      <span>Duration: {exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 light:text-slate-500" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Responsibilities */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-200 light:text-slate-800 uppercase font-mono tracking-wide text-xs">
                    Key Work &amp; Production Workflows
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-300 light:text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 light:text-cyan-700 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Value & Transferable Skills */}
                <div className="pt-4 border-t border-slate-800/70 light:border-slate-300/60">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400 light:text-slate-600 mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 light:text-emerald-700" />
                    <span>KEY TAKEAWAYS &amp; ENGINEERING VALUE:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.valueGained.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg neu-inset bg-[#090d14]/75 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 text-slate-300 light:text-slate-700 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Career Transition Note */}
                <div className="p-4 sm:p-5 rounded-xl neu-inset bg-[#090d14]/70 light:bg-[#dce2ea]/85 border border-cyan-500/20 light:border-white/55 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400 light:text-cyan-700 uppercase tracking-wide">
                    <ArrowRightCircle className="w-4 h-4" />
                    <span>{exp.transitionTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 light:text-slate-700 leading-relaxed">
                    {exp.transitionNote}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
