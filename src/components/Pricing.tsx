import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { haptics } from '../utils/haptics';

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const handleToggle = () => {
    haptics.mediumImpact();
    setIsAnnual(!isAnnual);
  };

  const handlePlanSelect = () => {
    haptics.selection();
  };

  return (
    <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Choose your plan.
        </h2>
        <p className="text-xl text-[var(--apple-gray)] max-w-2xl mx-auto mb-8">
          Simple, transparent pricing for everyone.
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className={`font-medium ${!isAnnual ? 'text-[var(--text-color)]' : 'text-[var(--apple-gray)]'}`}>Monthly</span>
          <button 
            onClick={handleToggle}
            className="relative w-16 h-8 rounded-full bg-black/10 dark:bg-white/20 transition-colors apple-btn"
            aria-label="Toggle billing cycle"
          >
            <motion.div 
              className="absolute top-1 left-1 w-6 h-6 bg-white dark:bg-black rounded-full shadow-md"
              animate={{ x: isAnnual ? 32 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`font-medium ${isAnnual ? 'text-[var(--text-color)]' : 'text-[var(--apple-gray)]'}`}>Annually</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Basic Plan */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="apple-card p-8 flex flex-col"
        >
          <h3 className="text-2xl font-semibold mb-2">Standard</h3>
          <p className="text-[var(--apple-gray)] mb-6">Perfect for getting started.</p>
          <div className="text-5xl font-bold tracking-tighter mb-8">
            ${isAnnual ? '99' : '12'}
            <span className="text-lg font-normal text-[var(--apple-gray)]">/mo</span>
          </div>
          <ul className="space-y-4 mb-8 flex-grow">
            {['1 User', '10GB Storage', 'Basic Support', 'Community Access'].map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <Check size={20} className="text-[var(--text-color)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <button 
            onClick={handlePlanSelect}
            className="w-full py-4 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 font-semibold transition-colors apple-btn"
          >
            Get Started
          </button>
        </motion.div>

        {/* Pro Plan */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          className="apple-card p-8 flex flex-col border-[var(--text-color)] relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-[var(--text-color)]" />
          <div className="absolute top-4 right-4 bg-black/5 dark:bg-white/10 text-[var(--text-color)] px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase">
            Most Popular
          </div>
          <h3 className="text-2xl font-semibold mb-2">Pro</h3>
          <p className="text-[var(--apple-gray)] mb-6">For power users and professionals.</p>
          <div className="text-5xl font-bold tracking-tighter mb-8">
            ${isAnnual ? '299' : '32'}
            <span className="text-lg font-normal text-[var(--apple-gray)]">/mo</span>
          </div>
          <ul className="space-y-4 mb-8 flex-grow">
            {['Unlimited Users', '1TB Storage', 'Priority Support', 'Advanced Analytics', 'Custom Domains'].map((feature, i) => (
              <li key={i} className="flex items-center gap-3">
                <Check size={20} className="text-[var(--text-color)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <button 
            onClick={handlePlanSelect}
            className="w-full py-4 rounded-full bg-[var(--text-color)] text-[var(--bg-color)] font-semibold transition-colors apple-btn shadow-lg hover:shadow-xl"
          >
            Subscribe Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
