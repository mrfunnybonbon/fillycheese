import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { haptics } from './utils/haptics';
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import {
  BasicPatterns, ToggleSwitch, Stepper, SegmentedControl, Slider,
  Keypad, LongPress, Rating, Accordion, VolumeControl, Checkboxes,
  SwipeAction, DraggableItem, Dial, RadioButtons
} from './components/HapticFeatures';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isDebug, setIsDebug] = useState(true);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    haptics.setDebug(isDebug);
  }, [isDebug]);

  const toggleDark = () => {
    haptics.medium();
    setIsDark(!isDark);
  };

  const toggleDebug = () => {
    haptics.medium();
    setIsDebug(!isDebug);
  };

  const Card = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="apple-card p-6 flex flex-col gap-4">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="flex-1 flex items-center justify-center">
        {children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-300 pb-24">
      {/* Header */}
      <nav className="glass-nav sticky top-0 z-50 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--accent)] rounded-xl flex items-center justify-center shadow-sm">
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-3 h-3 bg-white rounded-full"
              />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Haptical</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleDebug}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors apple-btn ${isDebug ? 'bg-[var(--accent)] text-white' : 'bg-black/5 dark:bg-white/10'}`}
            >
              {isDebug ? <Volume2 size={16} /> : <VolumeX size={16} />}
              <span className="hidden sm:inline">Audio Debug</span>
            </button>
            <button 
              onClick={toggleDark}
              className="p-2 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 transition-colors apple-btn"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Feel the interface.</h2>
          <p className="text-lg text-[var(--muted)]">
            A testing playground for web haptics. Interact with the components below to experience different tactile feedback patterns. Turn on Audio Debug to hear the haptics if your device doesn't support them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card title="Basic Patterns">
            <div className="w-full"><BasicPatterns /></div>
          </Card>
          
          <Card title="Toggle Switch">
            <div className="w-full"><ToggleSwitch /></div>
          </Card>

          <Card title="Stepper">
            <Stepper />
          </Card>

          <Card title="Segmented Control">
            <div className="w-full"><SegmentedControl /></div>
          </Card>

          <Card title="Slider">
            <div className="w-full"><Slider /></div>
          </Card>

          <Card title="Keypad">
            <Keypad />
          </Card>

          <Card title="Long Press">
            <LongPress />
          </Card>

          <Card title="Rating">
            <Rating />
          </Card>

          <Card title="Accordion">
            <div className="w-full"><Accordion /></div>
          </Card>

          <Card title="Volume Control">
            <VolumeControl />
          </Card>

          <Card title="Checkboxes">
            <div className="w-full flex flex-col gap-2"><Checkboxes /></div>
          </Card>

          <Card title="Radio Buttons">
            <RadioButtons />
          </Card>

          <Card title="Swipe Action">
            <div className="w-full"><SwipeAction /></div>
          </Card>

          <Card title="Draggable">
            <div className="w-full"><DraggableItem /></div>
          </Card>

          <Card title="Rotary Dial">
            <Dial />
          </Card>
        </div>
      </main>
    </div>
  );
}
