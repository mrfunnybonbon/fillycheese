import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { haptics } from '../utils/haptics';

const stats = [
  { label: 'Pixels per eye', value: 23, suffix: 'M' },
  { label: 'Latency', value: 12, suffix: 'ms' },
  { label: 'Cameras', value: 12, suffix: '' },
  { label: 'Sensors', value: 5, suffix: '' }
];

function Counter({ from, to, suffix, duration = 2 }: { from: number, to: number, suffix: string, duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let lastHapticValue = from;
      const controls = animate(from, to, {
        duration,
        ease: [0.25, 0.46, 0.45, 0.94],
        onUpdate(value) {
          const rounded = Math.round(value);
          setCount(rounded);
          if (rounded !== lastHapticValue && rounded % 3 === 0) {
            haptics.lightImpact();
            lastHapticValue = rounded;
          }
        },
        onComplete() {
          haptics.success();
        }
      });
      return () => controls.stop();
    }
  }, [from, to, duration, isInView]);

  return (
    <span ref={ref} className="text-6xl md:text-7xl font-bold tracking-tighter">
      {count}{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section id="stats" className="py-24 px-6 bg-black/5 dark:bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
              className="flex flex-col gap-4"
            >
              <Counter from={0} to={stat.value} suffix={stat.suffix} />
              <span className="text-lg font-medium text-[var(--apple-gray)] tracking-wide uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
