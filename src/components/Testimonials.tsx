import React, { useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { haptics } from '../utils/haptics';

const testimonials = [
  {
    quote: "It feels like magic. The way it responds to your eyes and hands is unlike anything I've ever experienced.",
    author: "Sarah Jenkins",
    role: "Creative Director"
  },
  {
    quote: "A monumental leap forward in spatial computing. The clarity and responsiveness are simply breathtaking.",
    author: "David Chen",
    role: "Tech Reviewer"
  },
  {
    quote: "I can't imagine going back to a regular screen. This has completely transformed my workflow.",
    author: "Elena Rodriguez",
    role: "Software Engineer"
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    haptics.selection();
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    haptics.selection();
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Hear from the experts.
        </h2>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="overflow-hidden relative" ref={containerRef}>
          <motion.div 
            className="flex"
            animate={{ x: `-${currentIndex * 100}%` }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            onUpdate={(latest) => {
              // Continuous haptics during swipe/drag if we were using drag
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="w-full flex-shrink-0 px-4">
                <div className="apple-card p-10 md:p-16 text-center">
                  <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-8">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="font-semibold text-lg">{testimonial.author}</p>
                    <p className="text-[var(--apple-gray)]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button 
            onClick={handlePrev}
            className="p-4 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors apple-btn"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={handleNext}
            className="p-4 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors apple-btn"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
