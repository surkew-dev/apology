import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneWhySmiling = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),   // normal text playing
      setTimeout(() => setPhase(2), 3500),   // "Wait…"
      setTimeout(() => setPhase(3), 6000),   // "Why am I smiling…"
      setTimeout(() => setPhase(4), 9500),   // continue
      setTimeout(() => onComplete(), 13000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-8">
      <div className="text-center space-y-6">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p
              key="normal"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic"
            >
              There are so many things I could say…
            </motion.p>
          )}

          {phase === 2 && (
            <motion.p
              key="wait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 20px hsla(var(--glow-gold) / 0.4)" }}
            >
              Wait…
            </motion.p>
          )}

          {phase === 3 && (
            <motion.div
              key="smiling"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="space-y-4"
            >
              <p className="font-display text-xl md:text-3xl text-foreground/70 italic">
                Why am I smiling while writing this? 😳
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1, duration: 1 }}
                className="font-body text-sm md:text-base text-foreground/40"
              >
                …okay, moving on
              </motion.p>
            </motion.div>
          )}

          {phase === 4 && (
            <motion.p
              key="continue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic"
            >
              Anyway… where were we? 😄
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
