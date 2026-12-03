import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubSection from './components/GitHubSection';
import Education from './components/Education';
import Opportunities from './components/Opportunities';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#0b1018] light:bg-[#e4e9f0] text-slate-100 light:text-slate-800 transition-colors duration-300 font-sans selection:bg-cyan-500 selection:text-slate-950 bg-grid-pattern">
        <ParticlesBackground />
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <GitHubSection />
            <Education />
            <Opportunities />
            <ResumeSection />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}
