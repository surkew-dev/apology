import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const MEMORIES = [
  "The first time we talked 💬",
  "That random late-night conversation 🌙",
  "When you laughed so hard you couldn't breathe 😂",
  "The comfortable silences 🤫",
  "Every 'good night' text 🌙",
];

export const SceneRewindMemory = ({ onComplete }: Props) => {
  const [currentMemory, setCurrentMemory] = useState(-1);
  const [showFinal, setShowFinal] = useState(false);

  useEffect(() => {
    const timers = MEMORIES.map((_, i) =>
      setTimeout(() => setCurrentMemory(i), 1000 + i * 2000)
    );
    timers.push(setTimeout(() => setShowFinal(true), 1000 + MEMORIES.length * 2000));
    timers.push(setTimeout(() => onComplete(), 3000 + MEMORIES.length * 2000));
    return () => timers.forEach(clearTimeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden px-6">
      {/* Rewind label */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        className="absolute top-[15%] font-body text-sm tracking-[0.3em] uppercase text-muted-foreground"
      >
        ⏪ rewinding...
      </motion.p>

      <AnimatePresence mode="wait">
        {!showFinal && currentMemory >= 0 && (
          <motion.p
            key={currentMemory}
            initial={{ opacity: 0, x: 60, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -60, filter: "blur(6px)" }}
            transition={{ duration: 0.7 }}
            className="font-display text-xl md:text-3xl text-foreground/85 text-center italic"
          >
            {MEMORIES[currentMemory]}
          </motion.p>
        )}

        {showFinal && (
          <motion.p
            key="final"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-display text-2xl md:text-4xl text-glow-pink text-center italic"
            style={{ textShadow: "0 0 30px hsla(var(--glow-pink) / 0.4)" }}
          >
            I'd rewind every single one. 💖
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
