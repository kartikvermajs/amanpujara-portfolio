import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Code2, GraduationCap } from 'lucide-react';

const experiences = [
  {
    id: 1,
    title: 'Content Publishing & XML Associate — Aptara',
    icon: <Building2 className="w-5 h-5 text-accent" />,
    duration: '3 Months • Former Employee',
    description:
      'Worked in the PPC Department handling XML-based content publishing workflows, compiling structured journal publications, and maintaining strict quality standards in an MNC environment.',
    highlights: [
      'Managed XML-based digital publishing pipelines and formatting rules',
      'Handled structured academic journals and production deadlines',
      'Performed thorough quality checks ensuring content accuracy before transitioning into software development',
    ],
    tech: ['XML', 'Structured Content', 'Quality Checking', 'PPC Workflows'],
  },
  {
    id: 2,
    title: 'Full Stack Project Development & DSA Practice',
    icon: <Code2 className="w-5 h-5 text-accent" />,
    duration: '2024 – Present',
    description:
      'Building practical full-stack applications and strengthening core problem-solving skills across Java, Spring Boot, React, Python, and relational databases.',
    highlights: [
      'Built AI Expense Tracker using Java, Spring Boot, JWT security, MySQL, and React',
      'Developed Jarvis AI Assistant with Flask-SocketIO, Gemini API, and SpeechRecognition',
      'Practiced Java Data Structures, OOP, SQL queries, and JDBC CRUD operations',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST APIs', 'Python'],
  },
  {
    id: 3,
    title: 'Bachelor of Computer Applications (BCA) — Graphic Era University',
    icon: <GraduationCap className="w-5 h-5 text-accent" />,
    duration: '2023 – 2026 • CGPA: 7.5',
    description:
      'Completed undergraduate computer science studies in Dehradun covering software engineering, OOP in Java, DBMS, networking, and full-stack certifications.',
    highlights: [
      'Core coursework in OOP (Java), DBMS, Data Structures, OS, and Web Development',
      'Completed MongoDB Node.js Developer Path (MongoDB University)',
      'Completed Programming in Java certification (NPTEL, IIT)',
    ],
    tech: ['Java OOP', 'DBMS', 'Data Structures', 'MongoDB', 'Operating Systems'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 md:mb-6">
            Experience &amp; Learning Journey
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-8" />
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto">
            Corporate MNC workflow experience, hands-on full-stack development, and academic computer science foundations.
          </p>
        </motion.div>

        <div className="relative ml-2 md:ml-6">
          <div className="absolute left-[11px] top-6 bottom-4 w-[2px] bg-muted/20" />
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="mb-12 pl-12 relative flex flex-col items-start"
            >
              <div className="absolute left-0 top-[40px] w-6 h-6 bg-card border-none rounded-full flex items-center justify-center shadow-extruded-small ring-2 ring-accent ring-offset-2 ring-offset-background z-10">
                <div className="w-2 h-2 bg-accent rounded-full" />
              </div>

              <div className="bg-card w-full border-none shadow-extruded rounded-[32px] p-6 md:p-8 hover:-translate-y-1 hover:shadow-extruded-hover transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div className="flex items-center gap-2">
                    {exp.icon}
                    <h3 className="text-lg md:text-xl font-bold">{exp.title}</h3>
                  </div>

                  <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs md:text-sm font-semibold w-fit">
                    {exp.duration}
                  </span>
                </div>

                <p className="text-muted mb-4 leading-relaxed text-sm md:text-base">
                  {exp.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {exp.highlights.map((point, i) => (
                    <li
                      key={i}
                      className="text-sm md:text-base text-muted flex gap-2"
                    >
                      <span className="text-accent">•</span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs md:text-sm px-3 py-1.5 bg-card shadow-extruded-small border-none rounded-lg text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
