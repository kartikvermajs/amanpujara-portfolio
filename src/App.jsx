import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { StarsBackground } from './components/StarsBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen flex flex-col bg-background text-foreground">
        <StarsBackground />
        <Navbar />
        <main className="flex-1 w-full relative z-10">
          <div className="flex flex-col min-h-screen">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Experience />
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
