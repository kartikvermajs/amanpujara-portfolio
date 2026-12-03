import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, ExternalLink, Eye, X } from 'lucide-react';
import { personalData } from '../data/personalData';

export default function ResumeSection() {
  const [downloading, setDownloading] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    const link = document.createElement('a');
    link.href = personalData.resumePath;
    link.download = 'Aman_Pujara_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setDownloading(false), 2000);
  };

  const handleOpenInNewTab = () => {
    window.open(personalData.resumePath, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl neu-raised bg-gradient-to-r from-[#121a28] via-[#101724] to-[#0d131e] light:from-[#e8edf3] light:via-[#e4e9f0] light:to-[#dfe5ed] border border-cyan-500/20 light:border-white/70 p-8 sm:p-12 overflow-hidden glow-on-hover"
        >
          {/* Background Decorative Blob */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-cyan-500/10 light:bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset bg-[#090d14]/75 light:bg-[#dce2ea] border border-cyan-500/20 light:border-white/55 text-cyan-400 light:text-cyan-700 text-xs font-mono">
                <FileText className="w-3.5 h-3.5" /> Official Resume Document
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-800 tracking-tight">
                Curriculum Vitae &amp; <span className="gradient-text">Professional Summary</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 light:text-slate-600 leading-relaxed max-w-2xl">
                Review my BCA academic background, Aptara XML publishing experience, full-stack projects, and technical certifications.
              </p>
            </div>

            {/* Right Buttons */}
            <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
              <button
                onClick={handleDownload}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm neu-cta transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Downloading Resume...' : 'Download Resume (PDF)'}</span>
              </button>

              <button
                onClick={handleOpenInNewTab}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/70 light:border-white/65 text-slate-200 light:text-slate-800 hover:text-cyan-400 light:hover:text-cyan-700 text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4 text-cyan-400 light:text-cyan-700" />
                <span>Open Resume in New Tab</span>
              </button>

              <button
                onClick={() => setShowPreviewModal(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-mono text-slate-400 light:text-slate-600 hover:text-cyan-400 light:hover:text-cyan-700 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-slate-400 light:text-slate-500" />
                <span>Quick Document Preview</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPreviewModal(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl h-[85vh] bg-[#111824] light:bg-[#e4e9f0] border border-slate-800 light:border-white/65 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10"
            >
              <div className="p-4 bg-[#0b1018] light:bg-[#dfe5ed] border-b border-slate-800 light:border-slate-300/60 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-mono text-slate-200 light:text-slate-800">
                  <FileText className="w-4 h-4 text-cyan-400 light:text-cyan-700" /> Aman_Pujara_Resume.pdf
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOpenInNewTab}
                    className="px-3 py-1 rounded-lg neu-btn bg-[#111824] light:bg-[#e8edf3] text-xs font-mono text-cyan-400 light:text-cyan-700 border border-slate-800/60 light:border-white/60 flex items-center gap-1"
                  >
                    Open New Tab <ExternalLink className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setShowPreviewModal(false)}
                    className="p-1.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] text-slate-400 light:text-slate-600 hover:text-white light:hover:text-slate-900 border border-slate-800/60 light:border-white/60"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full bg-[#090d14] light:bg-[#dce2ea] flex items-center justify-center p-4">
                <iframe
                  src={personalData.resumePath}
                  title="Aman Pujara Resume Preview"
                  className="w-full h-full rounded-xl border border-slate-800 light:border-slate-300 bg-white"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
