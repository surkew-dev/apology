import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const Scene1 = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 2500),
      setTimeout(() => setPhase(3), 5500),
      setTimeout(() => onComplete(), 9000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative flex items-center justify-center h-full w-full">
      {/* Glowing star */}
      <AnimatePresence>
        {phase >= 1 && phase < 3 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: phase >= 2 ? 1.5 : 0.3, opacity: 1 }}
            exit={{ scale: 3, opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute w-4 h-4 rounded-full bg-glow-gold"
            style={{ boxShadow: "0 0 40px 20px hsla(var(--glow-gold) / 0.5), 0 0 80px 40px hsla(var(--glow-gold) / 0.2)" }}
          />
        )}
      </AnimatePresence>

      {/* Main text */}
      <AnimatePresence mode="wait">
        {phase === 2 && (
          <motion.p
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1.2 }}
            className="font-display text-2xl md:text-4xl text-foreground/90 text-center px-8 italic"
          >
            Every sincere apology begins with courage...
          </motion.p>
        )}

        {/* Name reveal — clear and prominent */}
        {phase === 3 && (
          <motion.div
            key="name"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <motion.span
              className="font-display text-6xl md:text-8xl font-semibold text-glow-pink text-center block"
              style={{ textShadow: "0 0 40px hsla(var(--glow-pink) / 0.6), 0 0 80px hsla(var(--glow-pink) / 0.3)" }}
            >
              Erivan
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-3xl md:text-4xl"
            >
              ✨
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
