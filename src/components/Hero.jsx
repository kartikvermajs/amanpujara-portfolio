import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { personalData } from '../data/personalData';

export default function Hero() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadResume = () => {
    setDownloading(true);
    const link = document.createElement('a');
    link.href = personalData.resumePath;
    link.download = 'Aman_Pujara_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden min-h-[92vh] flex items-center"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-cyan-500/10 light:bg-cyan-500/8 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 light:bg-sky-500/8 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-inset bg-[#090d14]/80 light:bg-[#dce2ea]/90 border border-cyan-500/25 light:border-white/60 text-cyan-400 light:text-cyan-700 text-xs font-medium backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400 light:bg-cyan-600" />
              </span>
              <span className="leading-snug">{personalData.statusBadge}</span>
            </div>

            {/* Greeting & Headline */}
            <div className="space-y-3">
              <p className="text-cyan-400 light:text-cyan-700 font-mono text-sm sm:text-base font-semibold tracking-wide">
                Hi, I&apos;m {personalData.name}.
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-100 light:text-slate-800 leading-[1.12]">
                <span className="gradient-text">{personalData.roleTitle}</span>
              </h1>
              <p className="font-mono text-xs sm:text-sm text-slate-400 light:text-slate-600 tracking-wide">
                Java • React • Spring Boot • JavaScript • MySQL
              </p>
            </div>

            {/* Intro Narrative */}
            <div className="space-y-3 text-sm sm:text-base text-slate-300 light:text-slate-600 max-w-2xl leading-relaxed">
              {personalData.heroIntro.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Quick Location & Highlights */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-slate-300 light:text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-400 light:text-cyan-700 shrink-0" />
                {personalData.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 light:text-cyan-700 shrink-0" />
                BCA Graduate (Graphic Era University)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 light:text-cyan-700 shrink-0" />
                Ex-Aptara (PPC / XML Workflows)
              </span>
            </div>

            {/* Hero CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm neu-cta transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl neu-btn bg-[#111824]/95 light:bg-[#e8edf3] border border-slate-800/70 light:border-white/65 hover:border-cyan-500/50 text-slate-100 light:text-slate-800 font-semibold text-sm transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-400 light:text-cyan-700" />
                <span>{downloading ? 'Downloading...' : 'Download Resume'}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl neu-btn bg-[#0f1622]/90 light:bg-[#e4e9f0] border border-slate-800/70 light:border-white/60 hover:border-cyan-500/50 text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700 font-semibold text-sm"
              >
                <Mail className="w-4 h-4 text-cyan-400 light:text-cyan-700" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Circular Profile Photo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem] rounded-full p-3 neu-raised bg-[#111824] light:bg-[#e8edf3] border border-slate-800/70 light:border-white/75 group">
              <div className="w-full h-full rounded-full overflow-hidden neu-inset border border-slate-800/50 light:border-white/60">
                <img
                  src={personalData.profileImage}
                  alt="Aman Pujara — Full Stack Developer Aspirant"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
