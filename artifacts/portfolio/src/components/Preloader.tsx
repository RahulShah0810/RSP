import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const duration = 2000; 
    const steps = 100;
    const stepTime = Math.max(duration / steps, 10);
    
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      
      // Easing out the counter at the end
      if (current > 80) {
        if (Math.random() > 0.5) setCount(current);
      } else {
        setCount(current);
      }
      
      if (current >= 100) {
        clearInterval(timer);
        setCount(100);
        setTimeout(() => {
          setIsVisible(false);
          setTimeout(onComplete, 800); // Wait for fade out
        }, 400);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-card border border-border/50 shadow-2xl"
            >
              <span className="font-display text-4xl font-bold tracking-tighter text-foreground">RS</span>
              
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-border"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="301.59"
                  strokeDashoffset={301.59 - (301.59 * count) / 100}
                  className="text-primary transition-all duration-75 ease-out"
                />
              </svg>
            </motion.div>
            
            <div className="font-mono text-sm font-medium tracking-widest text-muted-foreground">
              {count.toString().padStart(3, '0')} %
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
