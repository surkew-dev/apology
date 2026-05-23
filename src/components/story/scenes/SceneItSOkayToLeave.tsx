import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneItSOkayToLeave = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 9000),
      setTimeout(() => setPhase(4), 13500),
      setTimeout(() => onComplete(), 18000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-8">
      <div className="text-center space-y-6 max-w-lg">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 0.7, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/65 italic">
              I know you're tired.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic leading-relaxed">
              And I'm not going to tell you to stay<br />if staying hurts.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-2xl md:text-4xl text-foreground/90 italic leading-relaxed">
              But I need you to know <br />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1.2 }}
                className="text-glow-warm"
                style={{ textShadow: "0 0 25px hsla(350,60%,72%,0.4)" }}>
                wherever you go, you matter.
              </motion.span>
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl text-glow-pink italic"
              style={{ textShadow: "0 0 25px hsla(320,80%,75%,0.4)" }}>
              That doesn't change with distance. 🌿
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
