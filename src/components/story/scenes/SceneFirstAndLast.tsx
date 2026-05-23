import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneFirstAndLast = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 4000),
      setTimeout(() => setPhase(3), 7500),
      setTimeout(() => onComplete(), 11500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  // Background gradient shifts from warm sunrise to cool night
  const bgGradient =
    phase < 2
      ? "radial-gradient(ellipse at 50% 80%, hsla(40, 80%, 55%, 0.12), transparent 70%)"
      : phase < 3
        ? "radial-gradient(ellipse at 50% 80%, hsla(280, 50%, 40%, 0.1), transparent 70%)"
        : "radial-gradient(ellipse at 50% 30%, hsla(220, 60%, 30%, 0.15), transparent 70%)";

  return (
    <div className="flex items-center justify-center h-full w-full overflow-hidden px-8">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ background: bgGradient }}
        transition={{ duration: 2 }}
      />

      {/* Sun/Moon */}
      <AnimatePresence mode="wait">
        {phase >= 1 && phase < 3 && (
          <motion.div
            key="sun"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 0.6, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 2 }}
            className="absolute text-4xl md:text-6xl"
            style={{ top: "18%", left: "50%", transform: "translateX(-50%)" }}
          >
            🌅
          </motion.div>
        )}
        {phase >= 3 && (
          <motion.div
            key="moon"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 2 }}
            className="absolute text-4xl md:text-6xl"
            style={{ top: "18%", left: "50%", transform: "translateX(-50%)" }}
          >
            🌙
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 text-center space-y-5">
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-xl md:text-3xl text-foreground/80 italic"
          >
            You're my first thought in the morning…
          </motion.p>
        )}

        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 1.5 }}
            className="font-body text-sm md:text-base text-muted-foreground"
          >
            ☀️ → 🌙
          </motion.p>
        )}

        {phase >= 3 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="font-display text-2xl md:text-4xl text-glow-gold font-semibold"
            style={{ textShadow: "0 0 25px hsla(40, 80%, 65%, 0.4)" }}
          >
            …and my last thought at night. 🤍
          </motion.p>
        )}
      </div>
    </div>
  );
};
