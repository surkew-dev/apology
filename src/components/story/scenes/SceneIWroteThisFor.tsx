import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneIWroteThisFor = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState("");
  const fullText = "Erivan.";

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 4500),
      setTimeout(() => setPhase(3), 8500),
      setTimeout(() => setPhase(4), 13000),
      setTimeout(() => onComplete(), 18000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    if (phase !== 2) return;
    if (typed.length >= fullText.length) return;
    const t = setTimeout(() => setTyped(fullText.slice(0, typed.length + 1)), 120);
    return () => clearTimeout(t);
  }, [phase, typed]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 text-center space-y-0">
      <AnimatePresence mode="wait">
        {phase === 1 && (
          <motion.p key="p1"
            initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="font-display text-base text-foreground/40 italic">
            I built every scene of this for one person.
          </motion.p>
        )}

        {phase === 2 && (
          <motion.div key="p2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1 }} className="space-y-2">
            <p className="font-display text-sm text-foreground/35 italic">
              someone in Zakho, Kurdistan
            </p>
            <p className="font-display text-5xl md:text-7xl italic text-glow-pink"
              style={{ textShadow: "0 0 40px hsla(320,80%,70%,0.5)" }}>
              {typed}
              <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: typed.length >= fullText.length ? 0 : Infinity, duration: 0.6 }}
                className="opacity-80">|</motion.span>
            </p>
          </motion.div>
        )}

        {phase === 3 && (
          <motion.p key="p3"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.8, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-xl md:text-3xl text-foreground/75 italic leading-relaxed">
            someone I've never met in person,<br/>
            but who I know in a way that's<br/>
            hard to explain.
          </motion.p>
        )}

        {phase >= 4 && (
          <motion.div key="p4"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="space-y-4">
            <p className="font-display text-2xl md:text-4xl italic text-glow-warm"
              style={{ textShadow: "0 0 30px hsla(40,80%,65%,0.4)" }}>
              I wrote this for you.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ delay: 1.5, duration: 2 }}
              className="font-display text-base text-foreground/40 italic">
              all of it. every word. 🌿
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
