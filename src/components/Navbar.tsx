import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { haptics } from '../utils/haptics';

export function Navbar({ isDark, toggleDark }: { isDark: boolean; toggleDark: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuToggle = () => {
    haptics.selection();
    setIsOpen(!isOpen);
  };

  const handleThemeToggle = () => {
    haptics.mediumImpact();
    toggleDark();
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleMenuToggle}
              className="p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors apple-btn"
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>
            <a href="#" className="text-xl font-semibold tracking-tight" onClick={() => haptics.selection()}>
              Vision
            </a>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {['Features', 'Stats', 'Testimonials', 'Pricing'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:opacity-70 transition-opacity"
                onMouseEnter={() => haptics.lightImpact()}
                onClick={() => haptics.selection()}
              >
                {item}
              </a>
            ))}
          </div>

          <button 
            onClick={handleThemeToggle}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors apple-btn"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm z-40"
              onClick={handleMenuToggle}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed top-0 left-0 bottom-0 w-3/4 max-w-sm bg-[var(--bg-color)] z-50 shadow-2xl border-r border-[var(--card-border)] flex flex-col"
            >
              <div className="p-5 flex justify-between items-center border-b border-[var(--card-border)]">
                <span className="text-xl font-semibold tracking-tight">Menu</span>
                <button 
                  onClick={handleMenuToggle}
                  className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors apple-btn"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col p-6 gap-6 text-lg font-medium">
                {['Features', 'Stats', 'Testimonials', 'Pricing'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    className="hover:opacity-70 transition-opacity"
                    onClick={() => {
                      haptics.selection();
                      setIsOpen(false);
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
