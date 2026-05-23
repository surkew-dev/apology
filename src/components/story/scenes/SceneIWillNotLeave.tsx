import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// Long distance version: the fears of someone who's never met in person
const STATEMENTS = [
  { fear: "even though there's an ocean between us", response: "I'm not going anywhere." },
  { fear: "even though we've never actually met", response: "you're real to me." },
  { fear: "even when you don't reply for days", response: "I wait. without pressure." },
  { fear: "even when this feels impossible", response: "I still choose it." },
];

export const SceneIWillNotLeave = ({ onComplete }: Props) => {
  const [idx, setIdx] = useState(-1);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 600),
      ...STATEMENTS.map((_, i) =>
        setTimeout(() => setIdx(i), 2000 + i * 3200)
      ),
      setTimeout(() => setPhase(2), 2000 + STATEMENTS.length * 3200 + 800),
      setTimeout(() => onComplete(), 2000 + STATEMENTS.length * 3200 + 7000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && idx === -1 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="font-display text-sm md:text-base text-foreground/40 italic mb-10 text-center">
            some things I need you to know:
          </motion.p>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md space-y-5">
        <AnimatePresence mode="wait">
          {idx >= 0 && (
            <motion.div key={idx}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1 }}
              className="text-center space-y-3 px-4">
              <p className="font-display text-base md:text-xl text-foreground/50 italic">
                {STATEMENTS[idx].fear}
              </p>
              <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="font-display text-2xl md:text-4xl italic text-glow-pink"
                style={{ textShadow: "0 0 25px hsla(320,70%,70%,0.45)" }}>
                {STATEMENTS[idx].response}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="mt-10 text-center space-y-2 px-8">
            <p className="font-display text-xl md:text-3xl text-glow-warm italic"
              style={{ textShadow: "0 0 25px hsla(350,60%,72%,0.4)" }}>
              distance is just geography.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.55 }}
              transition={{ delay: 1, duration: 1.5 }}
              className="font-display text-base text-foreground/50 italic">
              it doesn't touch what's real. 🌿
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
