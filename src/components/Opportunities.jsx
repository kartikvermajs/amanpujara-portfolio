import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Mail, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/personalData';

export default function Opportunities() {
  return (
    <section id="opportunities" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl neu-raised bg-gradient-to-br from-[#121a28] via-[#101724] to-[#0d131e] light:from-[#e8edf3] light:via-[#e4e9f0] light:to-[#dfe5ed] border border-cyan-500/20 light:border-white/70 p-8 sm:p-12 overflow-hidden glow-on-hover"
        >
          <div className="absolute -right-16 -top-16 w-72 h-72 bg-cyan-500/10 light:bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset bg-[#090d14]/75 light:bg-[#dce2ea] border border-cyan-500/20 light:border-white/55 text-cyan-400 light:text-cyan-700 text-xs font-mono uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" /> Career Status
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-800 tracking-tight">
                {personalData.opportunities.heading}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed max-w-2xl">
                {personalData.opportunities.description}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {personalData.opportunities.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl neu-inset bg-[#090d14]/75 light:bg-[#dce2ea]/90 border border-slate-800/60 light:border-white/55 text-xs font-medium text-slate-200 light:text-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 light:text-cyan-700" />
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 light:text-slate-600 mb-1">
                <MapPin className="w-4 h-4 text-cyan-400 light:text-cyan-700" />
                <span>{personalData.location}</span>
              </div>

              <a
                href="#contact"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm neu-cta transition-all transform hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
