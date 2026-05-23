import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneSlowDance = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const petals = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    id: i,
    x: 5 + Math.random() * 90,
    size: 10 + Math.random() * 14,
    delay: Math.random() * 6,
    duration: 6 + Math.random() * 5,
    drift: -30 + Math.random() * 60,
    hue: [320, 350, 280, 40][Math.floor(Math.random() * 4)],
  })), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 4500),
      setTimeout(() => setPhase(3), 8500),
      setTimeout(() => setPhase(4), 12000),
      setTimeout(() => onComplete(), 16500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-8 overflow-hidden">
      {/* Floating petals */}
      {petals.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: "-20px",
            width: p.size,
            height: p.size * 0.6,
            background: `hsla(${p.hue}, 60%, 75%, 0.35)`,
            borderRadius: "50% 50% 40% 40%",
            filter: `blur(1px) drop-shadow(0 0 4px hsla(${p.hue}, 60%, 75%, 0.3))`,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, p.drift],
            rotate: [0, 180 + Math.random() * 180],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 4,
            ease: "linear",
          }}
        />
      ))}

      <div className="relative z-10 text-center space-y-6 max-w-lg">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p
              key="p1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.7, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/65 italic"
            >
              If life had a soundtrack…
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p
              key="p2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.85, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic"
            >
              you'd be that song that comes on<br />
              and makes everything feel okay.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p
              key="p3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.9, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic"
            >
              The kind you put on repeat<br />
              without even realizing it.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.div
              key="p4"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 2 }}
              className="space-y-3"
            >
              <p
                className="font-display text-2xl md:text-4xl text-glow-pink italic"
                style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.5)" }}
              >
                You're my favourite song, Erivan.
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.2, duration: 1.5 }}
                className="font-display text-base md:text-xl text-foreground/50 italic"
              >
                🎵 on repeat, forever 🎵
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
