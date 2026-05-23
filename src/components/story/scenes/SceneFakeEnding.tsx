import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneFakeEnding = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Phase 0: black screen (looks like it's over)
    const t1 = setTimeout(() => setPhase(1), 4000);  // "Wait… one more thing."
    const t2 = setTimeout(() => setPhase(2), 7000);  // The real message
    const t3 = setTimeout(() => onComplete(), 12000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full bg-background">
      <AnimatePresence mode="wait">
        {phase === 0 && (
          <motion.div
            key="black"
            initial={{ opacity: 1 }}
            className="absolute inset-0 bg-background"
          />
        )}

        {phase === 1 && (
          <motion.p
            key="wait"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-2xl md:text-4xl text-foreground/70 italic"
          >
            Wait… one more thing.
          </motion.p>
        )}

        {phase === 2 && (
          <motion.div
            key="message"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="text-center px-8 space-y-6"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-warm italic leading-relaxed"
              style={{ textShadow: "0 0 30px hsla(350, 60%, 72%, 0.4)" }}
            >
              Some people walk into your life and make it feel like home.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-xl md:text-2xl text-glow-pink italic"
            >
              You're one of them, Erivan.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
