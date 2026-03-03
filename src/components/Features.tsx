import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, Shield } from 'lucide-react';
import { haptics } from '../utils/haptics';

const features = [
  {
    icon: <Layers size={32} />,
    title: 'Spatial Computing',
    description: 'Interact with your digital world in a way that feels physical and real.',
    color: 'text-[var(--text-color)]',
    bg: 'bg-black/5 dark:bg-white/10'
  },
  {
    icon: <Zap size={32} />,
    title: 'M2 Performance',
    description: 'Incredible speed and power efficiency for the most demanding tasks.',
    color: 'text-[var(--text-color)]',
    bg: 'bg-black/5 dark:bg-white/10'
  },
  {
    icon: <Shield size={32} />,
    title: 'Privacy First',
    description: 'Your data is encrypted and protected by advanced security measures.',
    color: 'text-[var(--text-color)]',
    bg: 'bg-black/5 dark:bg-white/10'
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
        >
          Features that matter.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          className="text-xl text-[var(--apple-gray)] max-w-2xl mx-auto"
        >
          Everything you need to create, work, and play in a whole new dimension.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
            onMouseEnter={() => haptics.lightImpact()}
            className="apple-card p-8 flex flex-col items-start gap-6 group cursor-pointer"
          >
            <div className={`p-4 rounded-2xl ${feature.bg} ${feature.color} transition-transform duration-300 group-hover:scale-110`}>
              {feature.icon}
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-[var(--apple-gray)] leading-relaxed">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
