import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { haptics } from '../utils/haptics';
import { Star, ChevronDown, Trash2, GripHorizontal, Volume2, VolumeX } from 'lucide-react';

// 1. Basic Patterns
export function BasicPatterns() {
  const patterns = ['light', 'medium', 'heavy', 'success', 'warning', 'error', 'selection', 'rigid', 'soft'];
  return (
    <div className="grid grid-cols-3 gap-3">
      {patterns.map(p => (
        <button
          key={p}
          onClick={() => haptics.trigger(p)}
          className="apple-btn py-3 px-2 rounded-xl bg-black/5 dark:bg-white/10 text-sm font-medium capitalize hover:bg-black/10 dark:hover:bg-white/20"
        >
          {p}
        </button>
      ))}
    </div>
  );
}

// 2. Toggle Switch
export function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);
  return (
    <div className="flex items-center justify-between p-2">
      <span className="font-medium">Airplane Mode</span>
      <button
        onClick={() => {
          setIsOn(!isOn);
          haptics.medium();
        }}
        className={`relative w-14 h-8 rounded-full transition-colors duration-300 apple-btn ${isOn ? 'bg-[var(--accent)]' : 'bg-black/10 dark:bg-white/20'}`}
      >
        <motion.div
          className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-sm"
          animate={{ x: isOn ? 24 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}

// 3. Stepper
export function Stepper() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex items-center justify-center gap-6 p-2">
      <button
        onClick={() => { setCount(c => c - 1); haptics.light(); }}
        className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center text-xl apple-btn hover:bg-black/10 dark:hover:bg-white/20"
      >-</button>
      <span className="text-3xl font-semibold w-12 text-center">{count}</span>
      <button
        onClick={() => { setCount(c => c + 1); haptics.light(); }}
        className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center text-xl apple-btn hover:bg-black/10 dark:hover:bg-white/20"
      >+</button>
    </div>
  );
}

// 4. Segmented Control
export function SegmentedControl() {
  const [active, setActive] = useState('Map');
  const tabs = ['Map', 'Transit', 'Satellite'];
  return (
    <div className="flex p-1 bg-black/5 dark:bg-white/10 rounded-xl relative">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => {
            if (active !== tab) {
              setActive(tab);
              haptics.selection();
            }
          }}
          className={`flex-1 py-2 text-sm font-medium z-10 transition-colors ${active === tab ? 'text-[var(--text-color)]' : 'text-[var(--muted)]'}`}
        >
          {tab}
        </button>
      ))}
      <motion.div
        className="absolute top-1 bottom-1 w-[calc(33.33%-4px)] bg-[var(--card-bg)] rounded-lg shadow-sm"
        animate={{ x: tabs.indexOf(active) * 100 + '%' }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </div>
  );
}

// 5. Slider
export function Slider() {
  const [val, setVal] = useState(50);
  return (
    <div className="py-4 w-full">
      <input
        type="range"
        min="0" max="100"
        value={val}
        onChange={(e) => {
          const newVal = parseInt(e.target.value);
          if (newVal % 10 === 0 && newVal !== val) haptics.selection();
          if (newVal === 0 || newVal === 100) haptics.heavy();
          setVal(newVal);
        }}
        className="w-full accent-[var(--accent)]"
      />
      <div className="text-center mt-2 font-medium text-[var(--muted)]">{val}%</div>
    </div>
  );
}

// 6. Keypad
export function Keypad() {
  const [code, setCode] = useState('');
  const keys = ['1','2','3','4','5','6','7','8','9','*','0','#'];
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="h-8 text-2xl font-mono tracking-widest">{code}</div>
      <div className="grid grid-cols-3 gap-4">
        {keys.map(k => (
          <button
            key={k}
            onClick={() => {
              setCode(c => (c.length < 8 ? c + k : c));
              haptics.light();
            }}
            className="w-16 h-16 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center text-2xl font-medium apple-btn hover:bg-black/10 dark:hover:bg-white/20"
          >
            {k}
          </button>
        ))}
      </div>
      <button onClick={() => { setCode(''); haptics.rigid(); }} className="text-[var(--muted)] text-sm mt-2 apple-btn">Clear</button>
    </div>
  );
}

// 7. Long Press
export function LongPress() {
  const [isPressing, setIsPressing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    let interval: any;
    if (isPressing) {
      haptics.soft();
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            haptics.success();
            setIsPressing(false);
            return 100;
          }
          if (p % 20 === 0 && p > 0) haptics.selection();
          return p + 2;
        });
      }, 20);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isPressing]);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onPointerDown={() => setIsPressing(true)}
        onPointerUp={() => setIsPressing(false)}
        onPointerLeave={() => setIsPressing(false)}
        className="relative w-32 h-32 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center overflow-hidden apple-btn"
        style={{ transform: isPressing ? 'scale(0.95)' : 'scale(1)' }}
      >
        <div 
          className="absolute bottom-0 left-0 right-0 bg-[var(--accent)] opacity-20"
          style={{ height: `${progress}%`, transition: 'height 0.05s linear' }}
        />
        <span className="relative z-10 font-medium select-none">Hold Me</span>
      </button>
    </div>
  );
}

// 8. Rating
export function Rating() {
  const [rating, setRating] = useState(0);
  return (
    <div className="flex justify-center gap-2">
      {[1,2,3,4,5].map(star => (
        <button
          key={star}
          onClick={() => {
            setRating(star);
            haptics.medium();
          }}
          className="apple-btn p-1"
        >
          <Star size={32} className={star <= rating ? 'fill-[var(--accent)] text-[var(--accent)]' : 'text-[var(--muted)]'} />
        </button>
      ))}
    </div>
  );
}

// 9. Accordion
export function Accordion() {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[var(--card-border)] rounded-xl overflow-hidden">
      <button
        onClick={() => {
          setOpen(!open);
          haptics.selection();
        }}
        className="w-full p-4 flex justify-between items-center bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
      >
        <span className="font-medium">More Information</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }}>
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0 }}
        className="overflow-hidden bg-[var(--card-bg)]"
      >
        <div className="p-4 text-[var(--muted)] text-sm">
          This is some expanded content. Haptics make expanding and collapsing feel more physical and responsive.
        </div>
      </motion.div>
    </div>
  );
}

// 10. Volume Control (Vertical)
export function VolumeControl() {
  const [vol, setVol] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex items-center justify-center gap-6 h-48">
      <VolumeX size={20} className="text-[var(--muted)]" />
      <div 
        ref={containerRef}
        className="relative w-16 h-full bg-black/5 dark:bg-white/10 rounded-3xl overflow-hidden cursor-pointer"
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const y = e.clientY - rect.top;
          const newVol = 100 - Math.round((y / rect.height) * 100);
          setVol(Math.max(0, Math.min(100, newVol)));
          haptics.light();
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) {
            const rect = e.currentTarget.getBoundingClientRect();
            const y = e.clientY - rect.top;
            const newVol = 100 - Math.round((y / rect.height) * 100);
            const clamped = Math.max(0, Math.min(100, newVol));
            if (clamped !== vol) {
              if (clamped === 0 || clamped === 100) haptics.heavy();
              else if (clamped % 10 === 0) haptics.selection();
              setVol(clamped);
            }
          }
        }}
      >
        <motion.div 
          className="absolute bottom-0 left-0 right-0 bg-[var(--text-color)]"
          animate={{ height: `${vol}%` }}
          transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
        />
      </div>
      <Volume2 size={20} className="text-[var(--muted)]" />
    </div>
  );
}

// 11. Checkboxes
export function Checkboxes() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex items-center gap-3 p-2">
      <button
        onClick={() => {
          setChecked(!checked);
          checked ? haptics.light() : haptics.success();
        }}
        className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors apple-btn ${checked ? 'bg-[var(--accent)] border-[var(--accent)]' : 'border-[var(--muted)]'}`}
      >
        <motion.svg
          initial={false}
          animate={{ opacity: checked ? 1 : 0, scale: checked ? 1 : 0.5 }}
          className="w-4 h-4 text-white"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </motion.svg>
      </button>
      <span className="font-medium select-none">Enable feature</span>
    </div>
  );
}

// 12. Swipe Action
export function SwipeAction() {
  const [deleted, setDeleted] = useState(false);
  const x = useMotionValue(0);
  
  if (deleted) {
    return (
      <div className="h-16 flex items-center justify-center text-[var(--muted)]">
        Item deleted
      </div>
    );
  }

  return (
    <div className="relative h-16 bg-red-500 rounded-xl overflow-hidden flex items-center justify-end px-6">
      <Trash2 className="text-white" />
      <motion.div
        drag="x"
        dragConstraints={{ left: -100, right: 0 }}
        dragElastic={0.2}
        onDrag={(e, info) => {
          if (info.offset.x < -80) {
            haptics.warning();
          }
        }}
        onDragEnd={(e, info) => {
          if (info.offset.x < -80) {
            haptics.success();
            setDeleted(true);
          }
        }}
        style={{ x }}
        className="absolute inset-0 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl flex items-center px-4 font-medium z-10"
      >
        Swipe left to delete
      </motion.div>
    </div>
  );
}

// 13. Draggable
export function DraggableItem() {
  return (
    <div className="flex gap-4 p-4 bg-black/5 dark:bg-white/5 rounded-xl w-full">
      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={1}
        onDragStart={() => haptics.medium()}
        onDragEnd={() => haptics.light()}
        whileDrag={{ scale: 1.1, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
        className="w-16 h-16 bg-[var(--accent)] rounded-2xl flex items-center justify-center cursor-grab active:cursor-grabbing z-10"
      >
        <GripHorizontal className="text-white" />
      </motion.div>
      <div className="flex-1 border-2 border-dashed border-[var(--card-border)] rounded-2xl flex items-center justify-center text-[var(--muted)] text-sm">
        Drag me around
      </div>
    </div>
  );
}

// 14. Dial
export function Dial() {
  const [rotation, setRotation] = useState(0);
  const lastHapticRot = useRef(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        onDrag={(e, info) => {
          const newRot = rotation + info.delta.x;
          setRotation(newRot);
          if (Math.abs(newRot - lastHapticRot.current) > 15) {
            haptics.selection();
            lastHapticRot.current = newRot;
          }
        }}
        className="w-32 h-32 rounded-full border-4 border-[var(--card-border)] bg-[var(--card-bg)] shadow-sm flex items-center justify-center cursor-ew-resize"
        style={{ rotate: rotation }}
      >
        <div className="w-4 h-4 rounded-full bg-[var(--accent)] absolute top-2" />
      </motion.div>
      <div className="text-[var(--muted)] text-sm">Drag horizontally to turn</div>
    </div>
  );
}

// 15. Radio Buttons
export function RadioButtons() {
  const [selected, setSelected] = useState('A');
  return (
    <div className="flex gap-6">
      {['A', 'B', 'C'].map(opt => (
        <label key={opt} className="flex items-center gap-2 cursor-pointer">
          <input 
            type="radio" 
            name="radio-group" 
            className="hidden"
            checked={selected === opt}
            onChange={() => {
              setSelected(opt);
              haptics.selection();
            }}
          />
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selected === opt ? 'border-[var(--accent)]' : 'border-[var(--muted)]'}`}>
            <motion.div 
              initial={false}
              animate={{ scale: selected === opt ? 1 : 0 }}
              className="w-3 h-3 bg-[var(--accent)] rounded-full"
            />
          </div>
          <span className="font-medium">Option {opt}</span>
        </label>
      ))}
    </div>
  );
}
