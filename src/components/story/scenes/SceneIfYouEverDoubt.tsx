import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const doubts = [
  "if you ever feel like a burden…",
  "if you ever feel invisible…",
  "if you ever feel like too much…",
  "if you ever feel not enough…",
];

export const SceneIfYouEverDoubt = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [currentDoubt, setCurrentDoubt] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      ...doubts.map((_, i) =>
        setTimeout(() => setCurrentDoubt(i), 600 + i * 2200)
      ),
      setTimeout(() => setPhase(2), 600 + doubts.length * 2200 + 500),
      setTimeout(() => setPhase(3), 600 + doubts.length * 2200 + 3500),
      setTimeout(() => onComplete(), 600 + doubts.length * 2200 + 8000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      {/* Soft glow background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: phase >= 2
            ? "radial-gradient(ellipse at center, hsla(320, 50%, 30%, 0.15), transparent 70%)"
            : "radial-gradient(ellipse at center, hsla(220, 30%, 15%, 0.1), transparent 70%)"
        }}
        transition={{ duration: 2 }}
      />

      <div className="relative z-10 text-center space-y-8 max-w-lg">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p
              key={`doubt-${currentDoubt}`}
              initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
              animate={{ opacity: 0.65, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
              transition={{ duration: 1 }}
              className="font-display text-xl md:text-3xl text-foreground/60 italic"
            >
              {doubts[currentDoubt]}
            </motion.p>
          )}

          {phase === 2 && (
            <motion.div
              key="answer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="space-y-4"
            >
              <motion.p
                className="font-display text-2xl md:text-4xl text-foreground/90 italic"
              >
                Come back to this screen.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1, duration: 1.5 }}
                className="font-display text-base md:text-xl text-foreground/50 italic"
              >
                and read it again.
              </motion.p>
            </motion.div>
          )}

          {phase >= 3 && (
            <motion.div
              key="truth"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="space-y-5"
            >
              <motion.p
                className="font-display text-2xl md:text-4xl text-glow-pink italic leading-relaxed"
                style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.4)" }}
              >
                You are not too much.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1.5 }}
                className="font-display text-xl md:text-3xl text-glow-gold italic"
                style={{ textShadow: "0 0 20px hsla(40, 90%, 70%, 0.4)" }}
              >
                You are exactly right. 🌟
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
