import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center rounded-2xl w-10 h-10 md:w-11 md:h-8 text-muted hover:text-accent transition-all duration-300 shadow-extruded-small hover:shadow-extruded hover:-translate-y-px active:translate-y-px active:shadow-inset-small cursor-pointer"
      aria-label="Toggle theme"
    >
      <Sun
        className={`absolute h-[1.2rem] w-[1.2rem] transition-all duration-300 ${
          isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'
        }`}
      />
      <Moon
        className={`absolute h-[1.2rem] w-[1.2rem] transition-all duration-300 ${
          isDark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'
        }`}
      />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
