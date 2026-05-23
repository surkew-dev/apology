import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const regrets = [
  "the moments I was too stubborn to listen 🙁",
  "the times I let pride get in the way 💔",
  "every message I should have sent but didn't ✉️",
  "how I made you feel like you didn't matter 🥀",
  "choosing silence when you needed words 🤐",
  "not fighting harder for what we had 💜",
];

export const SceneThingsILove = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      ...regrets.map((_, i) =>
        setTimeout(() => setVisibleItems(p => [...p, i]), 2500 + i * 1500)
      ),
      setTimeout(() => setPhase(2), 2500 + regrets.length * 1500 + 1000),
      setTimeout(() => onComplete(), 2500 + regrets.length * 1500 + 4000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 overflow-hidden">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 0.3 : 1 }}
            transition={{ duration: 1 }}
            className="font-display text-2xl md:text-4xl text-glow-pink italic mb-10 text-center"
            style={{ textShadow: "0 0 20px hsla(320, 80%, 75%, 0.3)" }}
          >
            Things I wish I had done differently:
          </motion.h2>
        )}
      </AnimatePresence>

      <div className="space-y-3 max-w-md relative z-10">
        {regrets.map((item, i) => (
          <AnimatePresence key={i}>
            {visibleItems.includes(i) && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="px-5 py-3 rounded-xl font-body text-sm md:text-base text-foreground/90"
                style={{
                  background: `hsla(${[320, 280, 40, 350, 220, 320][i]}, 50%, 40%, 0.15)`,
                  border: `1px solid hsla(${[320, 280, 40, 350, 220, 320][i]}, 50%, 60%, 0.2)`,
                }}
              >
                <span className="text-muted-foreground mr-2 font-display italic">
                  {i + 1}.
                </span>
                {item}
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="mt-8 font-display text-xl md:text-2xl text-glow-gold italic text-center"
            style={{ textShadow: "0 0 20px hsla(40, 90%, 70%, 0.4)" }}
          >
            …I'd undo every single one if I could.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
