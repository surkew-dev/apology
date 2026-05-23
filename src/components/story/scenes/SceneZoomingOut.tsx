import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const LEVELS = [
  { label: "This moment", emoji: "📱", desc: "you, reading this, right now" },
  { label: "This room", emoji: "🚪", desc: "wherever you are tonight" },
  { label: "This city", emoji: "🌆", desc: "full of people who don't know you yet" },
  { label: "This world", emoji: "🌍", desc: "8 billion people. only one you." },
  { label: "This universe", emoji: "🌌", desc: "infinite stars. still you're the brightest." },
];
 
export const SceneZoomingOut = ({ onComplete }: Props) => {
  const [level, setLevel] = useState(0);
  const [phase, setPhase] = useState(0);
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...LEVELS.map((_, i) =>
        setTimeout(() => setLevel(i), 1000 + i * 3500)
      ),
      setTimeout(() => setPhase(2), 1000 + LEVELS.length * 3500 + 2000),
      setTimeout(() => onComplete(), 1000 + LEVELS.length * 3500 + 9000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  const current = LEVELS[level];
 
  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Expanding rings */}
      {Array.from({ length: level + 1 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-foreground/5"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{ width: 80 + i * 90, height: 80 + i * 90 }}
        />
      ))}
 
      <div className="relative z-10 text-center px-8 space-y-4">
        <AnimatePresence>
          {phase >= 1 && phase < 2 && (
            <motion.div
              key="zoom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ duration: 1 }}
                className="font-body text-xs uppercase tracking-[0.3em] text-muted-foreground"
              >
                zooming out…
              </motion.p>
 
              <AnimatePresence mode="wait">
                <motion.div
                  key={level}
                  initial={{ opacity: 0, scale: 0.7, filter: "blur(8px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.2, filter: "blur(4px)" }}
                  transition={{ duration: 0.8 }}
                  className="space-y-3"
                >
                  <motion.span
                    className="text-5xl md:text-7xl block"
                    animate={{ scale: [0.9, 1.05, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    {current.emoji}
                  </motion.span>
                  <p className="font-display text-xl md:text-3xl text-foreground/90 italic">
                    {current.label}
                  </p>
                  <p className="font-display text-sm md:text-base text-foreground/45 italic">
                    {current.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
 
              {/* Progress line */}
              <div className="flex justify-center gap-2">
                {LEVELS.map((_, i) => (
                  <motion.div
                    key={i}
                    className="rounded-full"
                    animate={{
                      width: i === level ? 20 : 6,
                      background: i <= level ? "hsla(320,70%,70%,0.8)" : "hsla(320,70%,70%,0.15)",
                    }}
                    style={{ height: 6 }}
                    transition={{ duration: 0.4 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
 
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute z-20 text-center space-y-4 px-8"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.5)" }}
            >
              No matter how far out you zoom 
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.5)" }}
            >
              you're still the most remarkable thing in the frame. 🌌
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};