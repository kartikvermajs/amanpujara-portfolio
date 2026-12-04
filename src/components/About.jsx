import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Terminal, Database } from 'lucide-react';

const philosophies = [
  {
    icon: Terminal,
    title: 'Backend Engineering',
    description:
      'Building structured REST APIs, JWT authentication, and server-side business logic using Java, Spring Boot, and Spring Data JPA.',
  },
  {
    icon: Layers,
    title: 'Full Stack Development',
    description:
      'Connecting responsive React, JavaScript, and Tailwind CSS interfaces with scalable backend architectures and clean state management.',
  },
  {
    icon: Database,
    title: 'Databases & Workflows',
    description:
      'Designing MySQL and MongoDB schemas while applying MNC XML publishing quality standards and Git discipline from Aptara.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 md:mb-6">
            About Me
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-8" />
          <p className="text-lg md:text-xl text-muted leading-relaxed">
            I am a <span className="text-foreground font-medium">BCA Graduate (2023–2026)</span> from Graphic Era University and an aspiring <span className="text-foreground font-medium">Full Stack Developer</span> based in Greater Noida. After gaining MNC experience at Aptara in XML publishing workflows, I am focused on building practical software with Java, Spring Boot, React, and MySQL.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {philosophies.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="h-full p-6 md:p-8 bg-card shadow-extruded rounded-[32px] hover:-translate-y-1 hover:shadow-extruded-hover transition-all duration-300">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-card shadow-inset-deep rounded-2xl flex items-center justify-center mb-4 md:mb-6 text-accent">
                    <Icon className="w-6 h-6 md:w-8 md:h-8" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted leading-relaxed md:text-lg">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
