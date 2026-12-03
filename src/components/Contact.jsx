import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, CheckCircle2, Copy, ExternalLink, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/personalData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neu-inset bg-[#090d14]/75 light:bg-[#d7dee8] border border-cyan-500/20 light:border-white/55 text-cyan-400 light:text-cyan-700 text-xs font-mono uppercase tracking-wider mb-3">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-800 tracking-tight">
            Contact &amp; <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Based in Greater Noida and open to Full Stack, Java, and Software Engineering Trainee opportunities.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl space-y-4"
          >
            <h3 className="text-xl font-bold text-slate-100 light:text-slate-800 mb-2">
              Direct Contact Information
            </h3>

            {/* Email Card */}
            <div className="flex items-center justify-between gap-3 p-4 rounded-2xl neu-inset bg-[#090d14]/75 light:bg-[#dce2ea]/85 border border-slate-800/60 light:border-white/55 hover:border-cyan-500/40 transition-colors">
              <a
                href={`mailto:${personalData.email}`}
                className="flex items-center gap-3.5 min-w-0 flex-1 group"
              >
                <div className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] text-cyan-400 light:text-cyan-700 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 light:text-slate-500 font-mono">Email Address</div>
                  <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-800 group-hover:text-cyan-400 light:group-hover:text-cyan-700 transition-colors truncate">
                    {personalData.email}
                  </div>
                </div>
              </a>

              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] border border-slate-800/60 light:border-white/60 text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-cyan-700 shrink-0"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 light:text-emerald-700" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personalData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl neu-inset bg-[#090d14]/75 light:bg-[#dce2ea]/85 border border-slate-800/60 light:border-white/55 hover:border-cyan-500/40 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] text-cyan-400 light:text-cyan-700 shrink-0">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 light:text-slate-500 font-mono">LinkedIn Profile</div>
                  <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-800 group-hover:text-cyan-400 light:group-hover:text-cyan-700 transition-colors truncate">
                    linkedin.com/in/aman-pujara3742
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 light:group-hover:text-cyan-700 shrink-0" />
            </a>

            {/* GitHub Card */}
            <a
              href={personalData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl neu-inset bg-[#090d14]/75 light:bg-[#dce2ea]/85 border border-slate-800/60 light:border-white/55 hover:border-cyan-500/40 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] text-cyan-400 light:text-cyan-700 shrink-0">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 light:text-slate-500 font-mono">GitHub Profile</div>
                  <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-800 group-hover:text-cyan-400 light:group-hover:text-cyan-700 transition-colors truncate">
                    github.com/{personalData.githubUsername}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 light:group-hover:text-cyan-700 shrink-0" />
            </a>

            {/* Location Card */}
            <div className="flex items-center gap-3.5 p-4 rounded-2xl neu-inset bg-[#090d14]/75 light:bg-[#dce2ea]/85 border border-slate-800/60 light:border-white/55">
              <div className="p-2.5 rounded-xl neu-btn bg-[#111824] light:bg-[#e8edf3] text-cyan-400 light:text-cyan-700 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 light:text-slate-500 font-mono">Location</div>
                <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-800">
                  {personalData.location}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Neumorphic Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="flex flex-col justify-between h-full space-y-5">
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-700 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl neu-inset bg-[#090d14]/85 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 text-sm text-slate-100 light:text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-700 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl neu-inset bg-[#090d14]/85 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 text-sm text-slate-100 light:text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs sm:text-sm font-semibold text-slate-200 light:text-slate-700 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can I help you?"
                    className="w-full px-4 py-3 rounded-xl neu-inset bg-[#090d14]/85 light:bg-[#dce2ea] border border-slate-800/60 light:border-white/55 text-sm text-slate-100 light:text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 transition-colors resize-y min-h-[145px]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-white font-bold text-sm neu-cta transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Opening Email Client...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
