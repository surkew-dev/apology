import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

const universes = ["🌊", "🏔️", "🌌", "🔥", "🌸"];

export const SceneParallelWorlds = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const portals = useMemo(() =>
    universes.map((emoji, i) => ({
      emoji,
      x: 15 + i * 17,
      y: 30 + (i % 2 === 0 ? -8 : 8),
      delay: i * 0.6,
    })), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 8000),
      setTimeout(() => onComplete(), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full overflow-hidden px-8">
      {/* Portal circles */}
      {phase >= 1 && portals.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: phase >= 2 ? 0.15 : 0.7,
            scale: phase >= 2 ? 0.5 : 1,
          }}
          transition={{ duration: 1, delay: p.delay, ease: "easeOut" }}
          className="absolute flex items-center justify-center"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 md:w-28 md:h-28 rounded-full border border-foreground/20"
              style={{
                background: `radial-gradient(circle, hsla(${200 + i * 30}, 60%, 50%, 0.15), transparent)`,
              }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-2xl md:text-3xl">
              {p.emoji}
            </span>
          </div>
        </motion.div>
      ))}

      <div className="relative z-10 text-center space-y-6">
        <AnimatePresence mode="wait">
          {phase >= 1 && phase < 2 && (
            <motion.p
              key="multiverse"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-2xl md:text-4xl text-foreground/80 italic"
            >
              In every universe…
            </motion.p>
          )}

          {phase >= 2 && (
            <motion.div
              key="choose"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="space-y-4"
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5 }}
                className="font-display text-2xl md:text-4xl text-foreground/80 italic"
              >
                every timeline…
              </motion.p>

              {phase >= 3 && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(5px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 2 }}
                  className="font-display text-3xl md:text-5xl text-glow-pink font-semibold"
                  style={{ textShadow: "0 0 30px hsla(var(--glow-pink) / 0.5)" }}
                >
                  I'd still choose you. 💫
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
