'use client';

import { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check if user has a saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('white');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('white');
      localStorage.setItem('theme', 'white');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-black/40 backdrop-blur-sm text-[#00FF00] shadow-[0_0_16px_rgba(0,255,0,0.18)] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_28px_rgba(0,255,0,0.55)]"
      aria-label={`Switch to ${isDark ? 'white' : 'dark'} mode`}
    >
      {isDark ? <FaSun size={20} className="text-yellow-400" /> : <FaMoon size={20} className="text-blue-400" />}
    </button>
  );
}
