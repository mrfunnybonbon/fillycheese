import React from 'react';
import { motion } from 'framer-motion';
import { haptics } from '../utils/haptics';

export function Hero() {
  const handlePrimaryClick = () => {
    haptics.selection();
  };

  const handleSecondaryClick = () => {
    haptics.lightImpact();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 px-6">
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-black/5 dark:bg-white/10 text-sm font-medium tracking-wide mb-6 border border-[var(--card-border)]">
            Introducing Vision OS
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight">
            Profoundly <br className="hidden md:block" />
            <span className="text-[var(--text-color)]">
              powerful.
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          className="text-xl md:text-2xl text-[var(--apple-gray)] dark:text-[var(--apple-gray-light)] max-w-2xl font-medium"
        >
          Experience the next generation of spatial computing. Designed for the future, built for today.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4"
        >
          <button 
            onClick={handlePrimaryClick}
            className="apple-btn bg-[var(--text-color)] text-[var(--bg-color)] px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl w-full sm:w-auto"
          >
            Buy Now
          </button>
          <button 
            onClick={handleSecondaryClick}
            className="apple-btn bg-transparent border border-[var(--card-border)] hover:bg-black/5 dark:hover:bg-white/10 px-8 py-4 rounded-full font-semibold text-lg w-full sm:w-auto"
          >
            Learn more
          </button>
        </motion.div>
      </div>
    </section>
  );
}
