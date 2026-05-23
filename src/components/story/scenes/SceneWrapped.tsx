import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const STATS = [
  { label: "Times you made me laugh", value: "∞", unit: "", hue: 40, icon: "😂" },
  { label: "Moments I wished you were here", value: "4,847", unit: "moments", hue: 320, icon: "🫶" },
  { label: "Times I reread your messages", value: "more than I'll admit", unit: "", hue: 280, icon: "💬" },
  { label: "Feelings I couldn't explain", value: "still counting", unit: "", hue: 350, icon: "🌀" },
  { label: "Your impact on my year", value: "#1", unit: "all-time", hue: 40, icon: "🏆" },
];
 
export const SceneWrapped = ({ onComplete }: Props) => {
  const [cardIdx, setCardIdx] = useState(-1);
  const [phase, setPhase] = useState(0);

  // ⏱️ Control intro duration here
  const INTRO_DURATION = 3000;
  const CARD_DURATION = 4000;
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      // Start intro
      setTimeout(() => setPhase(1), 400),

      // Show cards AFTER intro stays long enough
      ...STATS.map((_, i) =>
        setTimeout(() => setCardIdx(i), INTRO_DURATION + i * CARD_DURATION)
      ),

      // Final message
      setTimeout(
        () => setPhase(2),
        INTRO_DURATION + STATS.length * CARD_DURATION + 2000
      ),

      // Scene complete
      setTimeout(
        () => onComplete(),
        INTRO_DURATION + STATS.length * CARD_DURATION + 9000
      ),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  const current = cardIdx >= 0 ? STATS[cardIdx] : null;
 
  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: current
            ? `linear-gradient(135deg, hsla(${current.hue}, 60%, 12%, 1) 0%, hsla(${current.hue + 40}, 50%, 8%, 1) 100%)`
            : "linear-gradient(135deg, hsla(260, 40%, 10%, 1), hsla(280, 30%, 7%, 1))",
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
 
      {/* Confetti-like particles */}
      {current && Array.from({ length: 10 }, (_, i) => (
        <motion.div
          key={`p-${cardIdx}-${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 4 + Math.random() * 6,
            height: 4 + Math.random() * 6,
            background: `hsla(${current.hue + i * 15}, 70%, 65%, 0.6)`,
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 1], opacity: [0, 0.8, 0], y: -60 - Math.random() * 40 }}
          transition={{ duration: 1.2, delay: i * 0.08 }}
        />
      ))}
 
      <div className="relative z-10 w-full max-w-xs px-4">
        
        {/* INTRO */}
        <AnimatePresence>
          {phase === 1 && cardIdx < 0 && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5 }}
              className="text-center space-y-2"
            >
              <p className="font-body text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Your Year in Review
              </p>
              <p className="font-display text-4xl md:text-6xl font-semibold text-foreground/90">
                Erivan
              </p>
              <p className="font-display text-lg text-foreground/50 italic">
                Wrapped ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>
 
        {/* CARDS */}
        <AnimatePresence mode="wait">
          {current && phase < 2 && (
            <motion.div
              key={cardIdx}
              initial={{ opacity: 0, y: 40, scale: 0.92, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
              className="rounded-3xl p-7 space-y-5 text-center"
              style={{
                background: `linear-gradient(145deg, hsla(${current.hue}, 50%, 18%, 0.9), hsla(${current.hue + 30}, 40%, 12%, 0.9))`,
                border: `1px solid hsla(${current.hue}, 60%, 45%, 0.25)`,
                boxShadow: `0 30px 60px hsla(${current.hue}, 50%, 10%, 0.5), inset 0 1px 0 hsla(${current.hue}, 60%, 60%, 0.1)`,
              }}
            >
              <motion.div
                className="text-5xl"
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {current.icon}
              </motion.div>

              <p className="font-body text-xs uppercase tracking-widest text-foreground/40">
                {current.label}
              </p>

              <div>
                <motion.p
                  className="font-display font-semibold leading-none"
                  style={{
                    fontSize: current.value.length > 6 ? "2rem" : "3.5rem",
                    color: `hsla(${current.hue}, 80%, 75%, 1)`,
                    textShadow: `0 0 40px hsla(${current.hue}, 80%, 70%, 0.5)`,
                  }}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.6, type: "spring", stiffness: 200 }}
                >
                  {current.value}
                </motion.p>

                {current.unit && (
                  <p className="font-body text-xs text-foreground/35 mt-1">
                    {current.unit}
                  </p>
                )}
              </div>
            </motion.div>
          )}
 
          {/* FINAL MESSAGE */}
          {phase >= 2 && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="text-center space-y-4"
            >
              <p className="font-display text-2xl md:text-4xl text-foreground/90 italic">
                You were my highlight of the year.
              </p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="font-display text-lg text-foreground/50 italic"
              >
                No algorithm needed to figure that out. 🎧
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};