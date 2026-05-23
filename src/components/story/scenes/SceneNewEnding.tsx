import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneNewEnding = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1000),
      setTimeout(() => setPhase(2), 5500),
      setTimeout(() => setPhase(3), 10500),
      setTimeout(() => setPhase(4), 15000),
      setTimeout(() => onComplete(), 21000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-8 bg-background">
      <div className="text-center max-w-lg space-y-6">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-lg md:text-2xl text-foreground/50 italic">
              I'm not asking you to forget what happened.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.8, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl text-foreground/75 italic leading-relaxed">
              I'm asking you to believe that people can change.<br />
              That I can change.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.9, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl text-foreground/85 italic leading-relaxed">
              You gave us something real.<br />
              I want to give it back to you 
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="text-glow-warm" style={{ textShadow: "0 0 20px hsla(350,60%,72%,0.4)" }}>
                {" "}repaired, stronger, ours again.
              </motion.span>
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.div key="p4"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2.5 }}
              className="space-y-6">
              <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
                style={{ textShadow: "0 0 35px hsla(320,80%,75%,0.5)" }}>
                This isn't a goodbye story, Erivan.
              </p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 2 }}
                className="font-display text-xl md:text-3xl text-glow-gold italic"
                style={{ textShadow: "0 0 25px hsla(40,90%,70%,0.4)" }}>
                It's a coming back one.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
                transition={{ delay: 3, duration: 2 }}
                className="font-display text-base text-foreground/40 italic">
                and I'll be right here. Waiting. 🌱
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
