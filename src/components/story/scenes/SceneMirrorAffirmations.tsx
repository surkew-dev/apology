import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const AFFIRMATIONS = [
  "You are allowed to take up space.",
  "Your feelings are valid, every single one.",
  "You don't have to earn your place here.",
  "Being yourself is more than enough.",
  "You are someone's calm in the chaos.",
  "Today, and every day: you are enough.",
];

export const SceneMirrorAffirmations = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [current, setCurrent] = useState(0);
  const [showFinal, setShowFinal] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 600),
      ...AFFIRMATIONS.map((_, i) =>
        setTimeout(() => setCurrent(i), 1500 + i * 2800)
      ),
      setTimeout(() => setShowFinal(true), 1500 + AFFIRMATIONS.length * 2800 + 600),
      setTimeout(() => setPhase(2), 1500 + AFFIRMATIONS.length * 2800 + 3500),
      setTimeout(() => onComplete(), 1500 + AFFIRMATIONS.length * 2800 + 8500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden px-8">
      {/* Mirror shimmer */}
      {phase >= 1 && !showFinal && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          className="absolute rounded-2xl pointer-events-none"
          style={{
            width: "min(380px, 90vw)",
            height: "min(480px, 75vh)",
            background: "linear-gradient(135deg, hsla(220,30%,40%,0.06), hsla(280,30%,40%,0.04), hsla(220,30%,40%,0.07))",
            border: "1px solid hsla(220, 30%, 60%, 0.12)",
            boxShadow: "inset 0 0 60px hsla(220, 40%, 60%, 0.04)",
          }}
        />
      )}

      {/* Mirror reflection dot */}
      {phase >= 1 && !showFinal && (
        <motion.div
          className="absolute top-6 right-[30%] w-1.5 h-1.5 rounded-full bg-white/20 pointer-events-none"
        />
      )}

      <div className="relative z-10 text-center max-w-md space-y-6">
        <AnimatePresence>
          {phase >= 1 && !showFinal && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="font-display text-sm md:text-base text-foreground/35 italic tracking-widest uppercase"
            >
              look in the mirror, Erivan.
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!showFinal && (
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 1.2 }}
              className="font-display text-xl md:text-3xl text-foreground/90 italic leading-relaxed"
              style={{ textShadow: "0 0 20px hsla(320, 60%, 70%, 0.15)" }}
            >
              {AFFIRMATIONS[current]}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Progress dots */}
        {!showFinal && (
          <div className="flex justify-center gap-2">
            {AFFIRMATIONS.map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                animate={{ background: i <= current ? "hsla(320,70%,70%,0.8)" : "hsla(320,70%,70%,0.15)" }}
                transition={{ duration: 0.5 }}
              />
            ))}
          </div>
        )}

        <AnimatePresence>
          {showFinal && phase < 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="space-y-4"
            >
              <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
                style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.5)" }}>
                Read these whenever you forget.
              </p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
                transition={{ delay: 1, duration: 1.5 }}
                className="font-display text-base md:text-xl text-foreground/50 italic">
                I'll always mean them. 🪞💛
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8 absolute"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-warm italic"
              style={{ textShadow: "0 0 30px hsla(350,60%,72%,0.4)" }}>
              You deserve to believe these.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              So start today. 🌿
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
