import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneMissYou = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 4000),
      setTimeout(() => setPhase(3), 7500),
      setTimeout(() => setPhase(4), 11000),
      setTimeout(() => setPhase(5), 14000),
      setTimeout(() => onComplete(), 18000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-8 overflow-hidden">
      {phase >= 1 && Array.from({ length: 14 }, (_, i) => (
        <motion.div key={i} className="absolute w-px rounded-full"
          style={{
            height: 15 + Math.random() * 20,
            background: "linear-gradient(180deg, transparent, hsla(220, 60%, 70%, 0.2))",
            left: `${5 + i * 7}%`, top: "-30px",
          }}
          animate={{ y: ["0vh", "110vh"], opacity: [0, 0.4, 0.4, 0] }}
          transition={{ duration: 2.5 + Math.random() * 2, delay: Math.random() * 3,
            repeat: Infinity, ease: "linear" }}
        />
      ))}

      <div className="relative z-10 text-center space-y-6 max-w-md">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-lg text-foreground/45 italic">
              you know what's weird about missing someone online?
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="font-display text-xl md:text-2xl text-foreground/80 italic leading-relaxed">
              I miss someone I've never touched.<br/>
              never stood next to.<br/>
              never been in the same city as.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="font-display text-xl md:text-2xl text-foreground/80 italic">
              and yet when you go quiet for a few days <br/>
              I feel it. like a room that suddenly got cold.
            </motion.p>
          )}
          {phase === 4 && (
            <motion.p key="p4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.9, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="font-display text-xl md:text-3xl italic"
              style={{ color: "hsla(320,70%,75%,1)", textShadow: "0 0 20px hsla(320,70%,65%,0.3)" }}>
              people say "you can't miss<br/>what you never had."
            </motion.p>
          )}
          {phase >= 5 && (
            <motion.p key="p5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl italic text-glow-warm"
              style={{ textShadow: "0 0 25px hsla(40,80%,65%,0.4)" }}>
              but I miss you every single day. 🩵
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
