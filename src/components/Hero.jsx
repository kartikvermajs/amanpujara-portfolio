import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { ThemeToggle } from './ThemeToggle';
import { buttonClassName } from './Button';
import { personalData } from '../data/personalData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-dvh flex flex-col justify-center items-center py-20 overflow-hidden"
    >
      <div className="absolute top-3 right-3 z-50 md:hidden">
        <ThemeToggle />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex flex-col space-y-6 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-block mx-auto lg:mx-0 bg-card shadow-inset-small px-4 py-2 rounded-full w-fit">
              <span className="text-sm font-medium text-accent">
                Available for new opportunities
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground">
              Hi, I&apos;m <span className="text-accent">{personalData.name}</span>.
              <br />
              Full Stack Developer
            </h1>

            <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto lg:mx-0">
              BCA graduate from Graphic Era University and ex-Aptara XML workflow associate based in Greater Noida, building scalable web applications with Java, Spring Boot, React, and MySQL.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className={buttonClassName({ size: 'lg', className: 'w-full sm:w-auto rounded-xl group' })}
              >
                View Projects
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className={buttonClassName({ variant: 'outline', size: 'lg', className: 'w-full sm:w-auto rounded-xl' })}
              >
                Contact Me
              </a>

              <a
                href={personalData.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName({ variant: 'outline', size: 'lg', className: 'w-full sm:w-auto rounded-xl' })}
              >
                <Download className="w-4 h-4 mr-2" />
                Resume
              </a>

              <a
                href={personalData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName({
                  variant: 'outline',
                  size: 'lg',
                  className:
                    'w-full sm:w-auto rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-all group',
                })}
              >
                <LinkedinIcon className="w-4 h-4 mr-2 transition-all duration-300 group-hover:scale-110 group-hover:text-white" />
                Follow me on LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-68 h-68 sm:w-80 sm:h-80 lg:w-125 lg:h-125">
              <div className="rounded-full w-full h-full bg-card shadow-extruded flex items-center justify-center p-1 sm:p-2">
                <div className="rounded-full w-full h-full shadow-inset-deep overflow-hidden relative">
                  <img
                    src={personalData.profileImage}
                    alt={personalData.name}
                    className="w-full h-full object-cover object-top scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
