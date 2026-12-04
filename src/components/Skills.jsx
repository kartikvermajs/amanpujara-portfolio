import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS', 'Framer Motion'],
  },
  {
    title: 'Backend & Databases',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'MongoDB', 'SQL', 'JDBC', 'Python', 'Flask'],
  },
  {
    title: 'Tools & Workflows',
    skills: ['Git', 'GitHub', 'VS Code', 'Maven', 'XML', 'Structured Content', 'Quality Checking'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 md:mb-6">
            Technical Arsenal
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-8" />
          <p className="text-lg md:text-xl text-muted">
            Technologies and tools I use to build robust and scalable applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-card shadow-extruded rounded-[32px] p-6 md:p-8"
            >
              <h3 className="text-xl md:text-2xl font-semibold mb-6 md:mb-8 text-foreground">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="inline-block">
                    <span className="block px-4 py-2 bg-card shadow-extruded-small text-sm md:text-base font-medium text-muted rounded-xl hover:shadow-inset-small hover:text-accent hover:-translate-y-[0.5px] transition-all duration-300 select-none cursor-default">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
